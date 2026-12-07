# niu-cloud-connector
Javascript function API to access the NIU cloud.

[![Release](https://img.shields.io/github/release/gablau/niu-cloud-connector.svg)](https://github.com/gablau/niu-cloud-connector/releases)
[![Repo Status](https://www.repostatus.org/badges/latest/active.svg)](https://www.repostatus.org/#active)
[![GitHub issues](https://img.shields.io/github/issues/gablau/niu-cloud-connector.svg)](https://github.com/gablau/niu-cloud-connector/issues)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/gablau/niu-cloud-connector/blob/master/LICENSE)


### Changelog

See the [changelog](CHANGELOG.md) for all the details of each releases

## Requirements

* Node.js >= 22 (uses the native Fetch API).
* No runtime dependencies.

## Installation

```
$ git clone https://github.com/gablau/niu-cloud-connector.git
$ cd niu-cloud-connector
$ npm install
```

## Usage

```javascript
const niuCloudConnector = require("niu-cloud-connector");

const client = new niuCloudConnector.Client();

client.createSessionToken({
    account: process.env.NIU_ACCOUNT,
    password: process.env.NIU_PASSWORD
}).then(function(result) {
    return result.client.getVehicles();
}).then(function(result) {
    const sn = result.result[0].sn;

    return result.client.getMotorInfoV5({ sn: sn });
}).then(function(result) {
    console.log("Lock status: " + result.result.lockStatus);
}).catch(function(error) {
    console.log("Error: " + error.error.message);
});
```

Every function returns a promise, which resolves to ```{ client, result }```. On failure it rejects with ```{ client, debug, error: { message } }```.

Available functions:

| Function | Description |
| -------- | ----------- |
| ```createSessionToken``` / ```setSessionToken``` | Login with account and password or reuse a session token. |
| ```getVehicles``` | List of vehicles of the account (the NIU app uses a newer endpoint, ```/v5/scooter/list```). |
| ```getVehicleDetail``` | Details of a vehicle, e.g. the number of batteries (```battery_nums```). |
| ```getVehiclePos``` | Current position of a vehicle. **Deprecated**: not used by the NIU app anymore, use ```getMotorInfoV5``` (```postion```). |
| ```getMotorInfo``` / ```getMotorInfoV5``` | Vehicle state (v3 API / v5 API with additional data like tires, head light, charging time). |
| ```getBatteryInfo``` / ```getBatteryHealth``` / ```getBatteryChart``` | Battery state, health and charts (max. 2 batteries). |
| ```getBatteryInfoV5``` | Battery state of up to 3 batteries, with mileage, cycles and temperature per battery. |
| ```getOverallTally``` | Total mileage and days of usage. |
| ```getCyclingStatistics``` | Riding statistics per day, week or month. |
| ```getTracks``` / ```getTrackDetail``` / ```getTrackImage``` | Recorded tracks, track details and the map image of a track. ```getTrackDetail``` is **deprecated** (not used by the NIU app anymore, track points are always empty). |
| ```getFirmwareVersion``` / ```getUpdateInfo``` | Firmware information. |
| ```getSmartServiceStatus``` | End date of the NIU smart service. |
| ```getRideStat``` | Mileage of this week, last week and total (in m). |
| ```getTirePressure``` | Real time tire pressure and temperature (vehicles with tire gauge). |
| ```getPowerStatus``` | Power status of the vehicle. |
| ```getBatteryHistory``` | Batteries currently used and used before. |
| ```getVehicleCondition``` | Vehicle condition cards, as shown in the NIU app. |
| ```getUnreadMessages``` | Number of unread vehicle messages and the latest message. |

Note: some models have up to 3 batteries. Use ```getVehicleDetail``` to get the number of batteries and ```getBatteryInfoV5``` or ```getMotorInfoV5``` (```compartmentC```) for their state.

Note: the NIU cloud currently doesn't provide the GPS points of a track (```trackItems``` is ```null```), only the start and end point and the map image.

## API description

Find the API description in the [./doc](https://github.com/gablau/niu-cloud-connector/tree/master/doc) folder.

To regenerate it, run ```npm run generate-doc-html``` and ```npm run generate-doc-md```.

## Security notes

* The session token grants access to the account. It is not part of the serialized client, result or error objects, but don't log it.
* The debug mode (```enableDebugMode(true)```) prints whole responses, which contain personal data like the vehicle position. Don't enable it in production.
* Never commit credentials. The test script reads them from environment variables.

## Test

The test script runs against the real NIU cloud with your account. Create a ```.env``` file (it is ignored by git):

```
NIU_ACCOUNT=your@email.com
NIU_PASSWORD=yourpassword
```

and run:

```
$ node --env-file=.env test/test.js
```

Note, the output contains personal data like the position of the vehicle.

## Other related projects
* [node-red-contrib-niu-cloud](https://github.com/gablau/node-red-contrib-niu-cloud) (Node-RED) by me
* [niu-cloud-cli](https://github.com/BlueAndi/niu-cloud-cli) (Node CLI) by Andreas Merkle
* [niu_api_service.rb](https://gist.github.com/saschagehlich/36d3584ea3812e59abdb9a2de05b9be0) (Ruby on Rails) from Sascha Gehlich.
* [NIU-API](https://github.com/volkerschulz/NIU-API) (PHP) from Volker Schulz.
* [Web-App](https://github.com/aleixpellicer/niu) (PHP) from Aleix Pellicer. See [article in the Elektroroller-Forum](https://www.elektroroller-forum.de/viewtopic.php?f=63&t=9843) [German].

## Issues, Ideas and bugs

If you have further ideas or you found some bugs, great! Create a [issue](https://github.com/gablau/niu-cloud-connector/issues) or if
you are able and willing to fix it by yourself, clone the repository and create a pull request.

## Attributions

The project was born as a fork of [**niu-cloud-connector**](https://github.com/BlueAndi/niu-cloud-connector) original source code from [Andreas Merkle](https://github.com/BlueAndi)

## License
The whole source code is published under the [MIT license](http://choosealicense.com/licenses/mit/).
