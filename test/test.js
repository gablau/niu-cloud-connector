/** NIU cloud client, used to access the NIU cloud. */
const niuCloudConnector = require("../index");

/** EMail address / Username, taken from the environment (never commit credentials). */
var account = process.env.NIU_ACCOUNT || "";

/** Password, taken from the environment (never commit credentials). */
var password = process.env.NIU_PASSWORD || "";

if ((0 === account.length) || (0 === password.length)) {
    console.log("Please set NIU_ACCOUNT and NIU_PASSWORD, e.g. in a .env file and run: node --env-file=.env test/test.js");
    process.exit(1);
}


/** Client to access the NIU cloud */
var client = new niuCloudConnector.Client();
//client.enableDebugMode(true);

/** NIU vehicles */
var vehicles = [];

console.log("Creating session token ...");

client.createSessionToken({
    account: account,
    password: password
}).then(function(result) {

    /* Don't print the whole token, it grants access to the account. */
    console.log("\tSession token created: " + result.result.substring(0, 6) + "...");

    console.log("Get vehicles ...");
    return result.client.getVehicles();

}).then(function(result) {

    var index       = 0;
    var nextPromise = Promise.resolve({
        client: result.client,
        index: 0
    });

    vehicles = result.result;

    if (0 === vehicles.length) {

        console.log("\tNo vehicles found.");
        return Promise.reject(new Error("Aborted."));
    }

    for(index = 0; index < vehicles.length; ++index) {

        nextPromise = nextPromise.then(function(vehicleResult) {
            var vehicleIndex = vehicleResult.index;

            ++vehicleResult.index;

            console.log("\t#" + vehicleResult.index + " Vehicle: " + vehicles[vehicleIndex].type + " " + vehicles[vehicleIndex].name + " (" + vehicles[vehicleIndex].sn + ")");

            return result.client.getVehiclePos({
                sn: vehicles[vehicleIndex].sn
            }).then(function(vehiclePosResult) {

                console.log("\t\tCurrent position: latitude=" + vehiclePosResult.result.lat + " longitude=" + vehiclePosResult.result.lng);
                return Promise.resolve({
                    client: vehiclePosResult.client,
                    index: vehicleResult.index
                });
            });
        });
    }

    nextPromise = nextPromise.then(function() {
        
        console.log("Get battery info of " + vehicles[0].name);
        return result.client.getBatteryInfo({
            sn: vehicles[0].sn
        });
    });

    return nextPromise;

}).then(function(result) {

    var batteries = result.result.batteries;

    if ("object" === typeof batteries.compartmentA) {
        console.log("\tBattery " + batteries.compartmentA.bmsId + ": SOC " + batteries.compartmentA.batteryCharging + "%");
    }
    
    if ("object" === typeof batteries.compartmentB) {
        console.log("\tBattery " + batteries.compartmentB.bmsId + ": SOC " + batteries.compartmentB.batteryCharging + "%");
    }

    console.log("\tEstimated mileage: " + result.result.estimatedMileage);

    console.log("Get battery health ...");
    return result.client.getBatteryHealth({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    var batteries = result.result.batteries;

    if ("object" === typeof batteries.compartmentA) {
        console.log("\tBattery " + batteries.compartmentA.bmsId + ": grade " + batteries.compartmentA.gradeBattery + "%");
    }
    
    if ("object" === typeof batteries.compartmentB) {
        console.log("\tBattery " + batteries.compartmentB.bmsId + ": grade " + batteries.compartmentB.gradeBattery + "%");
    }

    console.log("Get vehicle detail ...");
    return result.client.getVehicleDetail({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tModel: " + result.result.sku_name + ", batteries: " + result.result.battery_nums);

    console.log("Get battery info (v5) ...");
    return result.client.getBatteryInfoV5({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    [ "batteryA", "batteryB", "batteryC" ].forEach(function(name) {
        var battery = result.result[name];

        if ((undefined !== battery) && (null !== battery)) {
            console.log("\t" + name + " " + battery.bms_id + ": SOC " + battery.battery_charging + "%, " +
                battery.battery_cycle + " cycles, " + battery.battery_temperature + " C, " +
                (battery.battery_total_mileage / 1000) + " km");
        }
    });

    console.log("Get motor info ...");
    return result.client.getMotorInfo({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tCurrent speed: " + result.result.nowSpeed);

    console.log("Get motor info (v5) ...");
    return result.client.getMotorInfoV5({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tLock status: " + result.result.lockStatus);
    console.log("\tTire pressure front/rear: " + result.result.front_wheel_pressure + " / " + result.result.back_wheel_pressure);
    console.log("\tHead light: " + result.result.head_light_status);
    console.log("\tCharging time: " + result.result.charging_time);

    console.log("Get overall tally ...");
    return result.client.getOverallTally({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tTotal mileage: " + result.result.totalMileage);

    console.log("Get firmware version ...");
    return result.client.getFirmwareVersion({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("Current firmware version: " + result.result.version);

    console.log("Get update info ...");
    return result.client.getUpdateInfo({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tUpdate info received.");

    console.log("Get ride statistics ...");
    return result.client.getRideStat({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tMileage this week: " + (Number(result.result.mileage_this_week) / 1000) + " km, last week: " + (Number(result.result.mileage_last_week) / 1000) + " km");

    console.log("Get tire pressure ...");
    return result.client.getTirePressure({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    if ((null !== result.result) && ("object" === typeof result.result) && (result.result.front)) {
        console.log("\tFront: " + result.result.front.pressure + " / rear: " + result.result.rear.pressure);
    } else {
        console.log("\tNo tire gauge available.");
    }

    console.log("Get power status ...");
    return result.client.getPowerStatus({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tPower status: " + result.result.status);

    console.log("Get battery history ...");
    return result.client.getBatteryHistory({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    var current = result.result.current_list || [];
    var history = result.result.history_list || [];
    console.log("\tBatteries in use: " + current.length + ", former: " + history.length);

    console.log("Get vehicle condition ...");
    return result.client.getVehicleCondition({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tCondition cards: " + (result.result.items || []).length);

    console.log("Get unread messages ...");
    return result.client.getUnreadMessages({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tUnread messages: " + result.result.unReadCount);

    console.log("Get smart service status ...");
    return result.client.getSmartServiceStatus({
        sn: vehicles[0].sn
    });

}).then(function(result) {

    console.log("\tSmart service until " + result.result.deadline + " (" + result.result.remainingTime + " days left)");

    console.log("Get cycling statistics (week) ...");
    return result.client.getCyclingStatistics({
        sn: vehicles[0].sn,
        period: "week"
    });

}).then(function(result) {

    var items = result.result.items;

    if (0 === items.length) {
        console.log("\tNo statistics available.");
    } else {
        console.log("\tCurrent week " + items[0].date + ": " + items[0].everdayMileage + " km, " +
            (items[0].ridingTime / 60).toFixed(0) + " min, avg. " + items[0].AvgSpeed + " km/h, max. " + items[0].maxSpeed + " km/h");
    }

    console.log("Get a track ...");
    return result.client.getTracks({
        sn: vehicles[0].sn,
        index: 0,
        pageSize: 1
    });

}).then(function(result) {

    if (0 === result.result.items.length) {
        console.log("\tNo tracks available.");
    } else {
        
        var track       = result.result.items[0];
        var startTime   = new Date(track.startTime);
        var endTime     = new Date(track.endTime);

        console.log("\tTrack: " + track.trackId);
        console.log("\t\tStart time  : " + startTime.toString());
        console.log("\t\tEnd time    : " + endTime.toString());
        console.log("\t\tDistance    : " + track.distance / 1000 + " km");
        console.log("\t\tAvg. speed  : " + track.avespeed + " km/h");
        console.log("\t\tRiding time : " + (track.ridingtime / 60).toFixed(1) + " min");

        console.log("Get a track detail ...");
        return result.client.getTrackDetail({
            sn: vehicles[0].sn,
            trackId: track.trackId,
            trackDate: track.date.toString()
        }).then(function(result) {

            var index       = 0;
            var trackItems  = result.result.trackItems;

            /* The NIU cloud may send no track points (trackItems is null). */
            if (!Array.isArray(trackItems) || (0 === trackItems.length)) {
                console.log("\tNo track points available.");
                return;
            }

            for(index = 0; index < trackItems.length; ++index) {
        
                console.log("\tItem #" + (index + 1));
                console.log("\t\tLongitude: " + trackItems[index].lng);
                console.log("\t\tLatitude: " + trackItems[index].lat);
            }

        }).then(function() {

            console.log("Get a track image ...");
            return result.client.getTrackImage({
                url: track.track_thumb
            });

        }).then(function(result) {

            console.log("\tTrack image: " + result.result.contentType + ", " + result.result.data.length + " byte");
        });
    }

}).catch(function(error) {

    if ("object" === typeof error) {

        if ("object" === typeof error.debug) {
            console.log("Debug: " + error.debug.date + " " + error.debug.funcName);
        }

        if ("object" === typeof error.error) {
            if (null === error.error) {
                console.log("Error: Unknown");
            } else if ("string" === typeof error.error.message) {
                console.log("Error: " + error.error.message);
            } else {
                console.log("Error: ");
                console.log(JSON.stringify(error.error, null, 4));
            }
        } else if ("string" === typeof error.message) {
            console.log("Error:");
            console.log(error.message);
        } else {
            console.log("Internal error: Unsupported error");
            console.log(JSON.stringify(error, null, 4));
        }
    } else {
        console.log("Error: Unknown");
    }

});
