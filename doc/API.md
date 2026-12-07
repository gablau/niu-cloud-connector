## Objects

<dl>
<dt><a href="#niuCloudConnector">niuCloudConnector</a> : <code>object</code></dt>
<dd><p>NIU cloud connector</p>
</dd>
</dl>

## Typedefs

<dl>
<dt><a href="#Error">Error</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#Token">Token</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#Vehicles">Vehicles</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#VehicleDetail">VehicleDetail</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#VehiclePos">VehiclePos</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#OverallTally">OverallTally</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#TrackDetail">TrackDetail</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#CompartmentBatteryInfo">CompartmentBatteryInfo</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#BatteryInfo">BatteryInfo</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#BatteryInfoV5Battery">BatteryInfoV5Battery</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#BatteryInfoV5">BatteryInfoV5</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#CompartmentBatteryInfoHealth">CompartmentBatteryInfoHealth</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#BatteryInfoHealth">BatteryInfoHealth</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#BatteryChartData">BatteryChartData</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#BatteryChart">BatteryChart</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#CyclingStatisticsItem">CyclingStatisticsItem</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#CyclingStatistics">CyclingStatistics</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#CompartmentMotorData">CompartmentMotorData</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#MotorData">MotorData</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#TireStatus">TireStatus</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#MotorDataV5">MotorDataV5</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#Tracks">Tracks</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#TrackImage">TrackImage</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#FirmwareVersion">FirmwareVersion</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#UpdateInfo">UpdateInfo</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#SmartServiceStatus">SmartServiceStatus</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#RideStat">RideStat</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#TireGauge">TireGauge</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#TirePressure">TirePressure</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#PowerStatus">PowerStatus</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#BatteryHistoryItem">BatteryHistoryItem</a> : <code>Object</code></dt>
<dd></dd>
<dt><a href="#BatteryHistory">BatteryHistory</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#VehicleCondition">VehicleCondition</a> : <code>Promise</code></dt>
<dd></dd>
<dt><a href="#UnreadMessages">UnreadMessages</a> : <code>Promise</code></dt>
<dd></dd>
</dl>

<a name="niuCloudConnector"></a>

## niuCloudConnector : <code>object</code>
NIU cloud connector

**Kind**: global namespace  

* [niuCloudConnector](#niuCloudConnector) : <code>object</code>
    * [.Client](#niuCloudConnector.Client)
        * [new niuCloudConnector.Client()](#new_niuCloudConnector.Client_new)
        * [._isDebugMode](#niuCloudConnector.Client+_isDebugMode)
        * [._requestTimeout](#niuCloudConnector.Client+_requestTimeout)
        * [._acceptLanguage](#niuCloudConnector.Client+_acceptLanguage)
        * [._niuAppVersion](#niuCloudConnector.Client+_niuAppVersion)
        * [._userAgent](#niuCloudConnector.Client+_userAgent)
        * [._appId](#niuCloudConnector.Client+_appId)
        * [.enableDebugMode(enableDebugMode)](#niuCloudConnector.Client+enableDebugMode)
        * [.setRequestTimeout(timeout)](#niuCloudConnector.Client+setRequestTimeout)
        * [.createSessionToken(options)](#niuCloudConnector.Client+createSessionToken) ⇒ [<code>Token</code>](#Token)
        * [.setSessionToken(options)](#niuCloudConnector.Client+setSessionToken) ⇒ <code>Promise</code>
        * [.getVehicles()](#niuCloudConnector.Client+getVehicles) ⇒ [<code>Vehicles</code>](#Vehicles)
        * [.getVehicleDetail(options)](#niuCloudConnector.Client+getVehicleDetail) ⇒ [<code>VehicleDetail</code>](#VehicleDetail)
        * ~~[.getVehiclePos(options)](#niuCloudConnector.Client+getVehiclePos) ⇒ [<code>VehiclePos</code>](#VehiclePos)~~
        * [.getOverallTally(options)](#niuCloudConnector.Client+getOverallTally) ⇒ [<code>OverallTally</code>](#OverallTally)
        * ~~[.getTrackDetail(options)](#niuCloudConnector.Client+getTrackDetail) ⇒ [<code>TrackDetail</code>](#TrackDetail)~~
        * [.getBatteryInfo(options)](#niuCloudConnector.Client+getBatteryInfo) ⇒ [<code>BatteryInfo</code>](#BatteryInfo)
        * [.getBatteryInfoV5(options)](#niuCloudConnector.Client+getBatteryInfoV5) ⇒ [<code>BatteryInfoV5</code>](#BatteryInfoV5)
        * [.getBatteryHealth(options)](#niuCloudConnector.Client+getBatteryHealth) ⇒ [<code>BatteryInfoHealth</code>](#BatteryInfoHealth)
        * [.getBatteryChart(options)](#niuCloudConnector.Client+getBatteryChart) ⇒ [<code>BatteryChart</code>](#BatteryChart)
        * [.getCyclingStatistics(options)](#niuCloudConnector.Client+getCyclingStatistics) ⇒ [<code>CyclingStatistics</code>](#CyclingStatistics)
        * [.getMotorInfo(options)](#niuCloudConnector.Client+getMotorInfo) ⇒ [<code>MotorData</code>](#MotorData)
        * [.getMotorInfoV5(options)](#niuCloudConnector.Client+getMotorInfoV5) ⇒ [<code>MotorDataV5</code>](#MotorDataV5)
        * [.getTracks(options)](#niuCloudConnector.Client+getTracks) ⇒ [<code>Tracks</code>](#Tracks)
        * [.getTrackImage(options)](#niuCloudConnector.Client+getTrackImage) ⇒ [<code>TrackImage</code>](#TrackImage)
        * [.getFirmwareVersion(options)](#niuCloudConnector.Client+getFirmwareVersion) ⇒ [<code>FirmwareVersion</code>](#FirmwareVersion)
        * [.getUpdateInfo(options)](#niuCloudConnector.Client+getUpdateInfo) ⇒ [<code>UpdateInfo</code>](#UpdateInfo)
        * [.getSmartServiceStatus(options)](#niuCloudConnector.Client+getSmartServiceStatus) ⇒ [<code>SmartServiceStatus</code>](#SmartServiceStatus)
        * [.getRideStat(options)](#niuCloudConnector.Client+getRideStat) ⇒ [<code>RideStat</code>](#RideStat)
        * [.getTirePressure(options)](#niuCloudConnector.Client+getTirePressure) ⇒ [<code>TirePressure</code>](#TirePressure)
        * [.getPowerStatus(options)](#niuCloudConnector.Client+getPowerStatus) ⇒ [<code>PowerStatus</code>](#PowerStatus)
        * [.getBatteryHistory(options)](#niuCloudConnector.Client+getBatteryHistory) ⇒ [<code>BatteryHistory</code>](#BatteryHistory)
        * [.getVehicleCondition(options)](#niuCloudConnector.Client+getVehicleCondition) ⇒ [<code>VehicleCondition</code>](#VehicleCondition)
        * [.getUnreadMessages(options)](#niuCloudConnector.Client+getUnreadMessages) ⇒ [<code>UnreadMessages</code>](#UnreadMessages)
    * [.AccountBaseUrl](#niuCloudConnector.AccountBaseUrl)
    * [.AppApiBaseUrl](#niuCloudConnector.AppApiBaseUrl)
    * [.DefaultRequestTimeout](#niuCloudConnector.DefaultRequestTimeout)
    * [.TrackImageDomains](#niuCloudConnector.TrackImageDomains)
    * [.TrackImageMaxSize](#niuCloudConnector.TrackImageMaxSize)
    * [.CyclingStatisticsPeriods](#niuCloudConnector.CyclingStatisticsPeriods)
    * [.isTrustedImageUrl(url)](#niuCloudConnector.isTrustedImageUrl) ⇒ <code>boolean</code>

<a name="niuCloudConnector.Client"></a>

### niuCloudConnector.Client
**Kind**: static class of [<code>niuCloudConnector</code>](#niuCloudConnector)  

* [.Client](#niuCloudConnector.Client)
    * [new niuCloudConnector.Client()](#new_niuCloudConnector.Client_new)
    * [._isDebugMode](#niuCloudConnector.Client+_isDebugMode)
    * [._requestTimeout](#niuCloudConnector.Client+_requestTimeout)
    * [._acceptLanguage](#niuCloudConnector.Client+_acceptLanguage)
    * [._niuAppVersion](#niuCloudConnector.Client+_niuAppVersion)
    * [._userAgent](#niuCloudConnector.Client+_userAgent)
    * [._appId](#niuCloudConnector.Client+_appId)
    * [.enableDebugMode(enableDebugMode)](#niuCloudConnector.Client+enableDebugMode)
    * [.setRequestTimeout(timeout)](#niuCloudConnector.Client+setRequestTimeout)
    * [.createSessionToken(options)](#niuCloudConnector.Client+createSessionToken) ⇒ [<code>Token</code>](#Token)
    * [.setSessionToken(options)](#niuCloudConnector.Client+setSessionToken) ⇒ <code>Promise</code>
    * [.getVehicles()](#niuCloudConnector.Client+getVehicles) ⇒ [<code>Vehicles</code>](#Vehicles)
    * [.getVehicleDetail(options)](#niuCloudConnector.Client+getVehicleDetail) ⇒ [<code>VehicleDetail</code>](#VehicleDetail)
    * ~~[.getVehiclePos(options)](#niuCloudConnector.Client+getVehiclePos) ⇒ [<code>VehiclePos</code>](#VehiclePos)~~
    * [.getOverallTally(options)](#niuCloudConnector.Client+getOverallTally) ⇒ [<code>OverallTally</code>](#OverallTally)
    * ~~[.getTrackDetail(options)](#niuCloudConnector.Client+getTrackDetail) ⇒ [<code>TrackDetail</code>](#TrackDetail)~~
    * [.getBatteryInfo(options)](#niuCloudConnector.Client+getBatteryInfo) ⇒ [<code>BatteryInfo</code>](#BatteryInfo)
    * [.getBatteryInfoV5(options)](#niuCloudConnector.Client+getBatteryInfoV5) ⇒ [<code>BatteryInfoV5</code>](#BatteryInfoV5)
    * [.getBatteryHealth(options)](#niuCloudConnector.Client+getBatteryHealth) ⇒ [<code>BatteryInfoHealth</code>](#BatteryInfoHealth)
    * [.getBatteryChart(options)](#niuCloudConnector.Client+getBatteryChart) ⇒ [<code>BatteryChart</code>](#BatteryChart)
    * [.getCyclingStatistics(options)](#niuCloudConnector.Client+getCyclingStatistics) ⇒ [<code>CyclingStatistics</code>](#CyclingStatistics)
    * [.getMotorInfo(options)](#niuCloudConnector.Client+getMotorInfo) ⇒ [<code>MotorData</code>](#MotorData)
    * [.getMotorInfoV5(options)](#niuCloudConnector.Client+getMotorInfoV5) ⇒ [<code>MotorDataV5</code>](#MotorDataV5)
    * [.getTracks(options)](#niuCloudConnector.Client+getTracks) ⇒ [<code>Tracks</code>](#Tracks)
    * [.getTrackImage(options)](#niuCloudConnector.Client+getTrackImage) ⇒ [<code>TrackImage</code>](#TrackImage)
    * [.getFirmwareVersion(options)](#niuCloudConnector.Client+getFirmwareVersion) ⇒ [<code>FirmwareVersion</code>](#FirmwareVersion)
    * [.getUpdateInfo(options)](#niuCloudConnector.Client+getUpdateInfo) ⇒ [<code>UpdateInfo</code>](#UpdateInfo)
    * [.getSmartServiceStatus(options)](#niuCloudConnector.Client+getSmartServiceStatus) ⇒ [<code>SmartServiceStatus</code>](#SmartServiceStatus)
    * [.getRideStat(options)](#niuCloudConnector.Client+getRideStat) ⇒ [<code>RideStat</code>](#RideStat)
    * [.getTirePressure(options)](#niuCloudConnector.Client+getTirePressure) ⇒ [<code>TirePressure</code>](#TirePressure)
    * [.getPowerStatus(options)](#niuCloudConnector.Client+getPowerStatus) ⇒ [<code>PowerStatus</code>](#PowerStatus)
    * [.getBatteryHistory(options)](#niuCloudConnector.Client+getBatteryHistory) ⇒ [<code>BatteryHistory</code>](#BatteryHistory)
    * [.getVehicleCondition(options)](#niuCloudConnector.Client+getVehicleCondition) ⇒ [<code>VehicleCondition</code>](#VehicleCondition)
    * [.getUnreadMessages(options)](#niuCloudConnector.Client+getUnreadMessages) ⇒ [<code>UnreadMessages</code>](#UnreadMessages)

<a name="new_niuCloudConnector.Client_new"></a>

#### new niuCloudConnector.Client()
NIU cloud connector client.

<a name="niuCloudConnector.Client+_isDebugMode"></a>

#### client.\_isDebugMode
Enable/Disable debug output

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_requestTimeout"></a>

#### client.\_requestTimeout
Timeout of a single HTTP request in ms.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_acceptLanguage"></a>

#### client.\_acceptLanguage
Accept language, used in HTTP request header.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_niuAppVersion"></a>

#### client.\_niuAppVersion
The NIU app version, which the niu-cloud-connector is derrived from.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_userAgent"></a>

#### client.\_userAgent
User agent, used in HTTP request header.Same format as the NIU app, but without device model and Android version.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_appId"></a>

#### client.\_appId
APP id used by the NIU app outside of China (international release).The NIU app for China (domestic release) uses "niu_ktdrr960" instead.Note: the account and app API base URLs of this library are the internationalones (-fk hosts); the hosts used in China are not verified.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+enableDebugMode"></a>

#### client.enableDebugMode(enableDebugMode)
Enable/Disable the debug mode.In the debug mode the whole HTTP response body is printed to console.Warning: the response contains personal data (e.g. vehicle position,VIN, tracks), therefore don't enable it in production.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  

| Param | Type | Description |
| --- | --- | --- |
| enableDebugMode | <code>boolean</code> | Enable/Disable debug mode. |

<a name="niuCloudConnector.Client+setRequestTimeout"></a>

#### client.setRequestTimeout(timeout)
Set the timeout of a single HTTP request.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  

| Param | Type | Description |
| --- | --- | --- |
| timeout | <code>number</code> | Timeout in ms (must be greater than 0). |

<a name="niuCloudConnector.Client+createSessionToken"></a>

#### client.createSessionToken(options) ⇒ [<code>Token</code>](#Token)
Create a session token, to get access to the cloud API.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>Token</code>](#Token) - Session token.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.account | <code>string</code> | EMail address or mobile phone number or username. |
| options.password | <code>string</code> | Account password. |

<a name="niuCloudConnector.Client+setSessionToken"></a>

#### client.setSessionToken(options) ⇒ <code>Promise</code>
Set a previous created session token, to get access to the cloud API.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: <code>Promise</code> - Nothing.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.token | <code>string</code> | Session token. |

<a name="niuCloudConnector.Client+getVehicles"></a>

#### client.getVehicles() ⇒ [<code>Vehicles</code>](#Vehicles)
Get a list of vehicles.Note, the NIU app uses /v5/scooter/list instead, which has different property names. See also getVehicleDetail().

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>Vehicles</code>](#Vehicles) - Vehicles.  
<a name="niuCloudConnector.Client+getVehicleDetail"></a>

#### client.getVehicleDetail(options) ⇒ [<code>VehicleDetail</code>](#VehicleDetail)
Get the details of a vehicle, e.g. the number of batteries.Note, the response contains personal data (e.g. the city of the vehicle).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>VehicleDetail</code>](#VehicleDetail) - Vehicle details.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getVehiclePos"></a>

#### ~~client.getVehiclePos(options) ⇒ [<code>VehiclePos</code>](#VehiclePos)~~
***The NIU app doesn't use this endpoint anymore. Use getMotorInfoV5() (result.postion) instead.***

Get current position of a vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>VehiclePos</code>](#VehiclePos) - Vehicle position.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getOverallTally"></a>

#### client.getOverallTally(options) ⇒ [<code>OverallTally</code>](#OverallTally)
Get overall tally of vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>OverallTally</code>](#OverallTally) - Overall tally.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getTrackDetail"></a>

#### ~~client.getTrackDetail(options) ⇒ [<code>TrackDetail</code>](#TrackDetail)~~
***The NIU app doesn't use this endpoint anymore (it uses /v5/track/detail/v3, which provides no data for vehicle tracks).It still works, but the NIU cloud provides only the start and end point (trackItems is null). Use getTrackImage() for the map.***

Get track details.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>TrackDetail</code>](#TrackDetail) - Track detail.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |
| options.trackId | <code>string</code> | Track identification number. |
| options.trackDate | <code>string</code> | Track date in yyyymmdd format. |

<a name="niuCloudConnector.Client+getBatteryInfo"></a>

#### client.getBatteryInfo(options) ⇒ [<code>BatteryInfo</code>](#BatteryInfo)
Get battery info of vehicle.Note, it supports max. 2 batteries (compartment A and B). For vehicles with3 batteries use getBatteryInfoV5().

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryInfo</code>](#BatteryInfo) - Battery info.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getBatteryInfoV5"></a>

#### client.getBatteryInfoV5(options) ⇒ [<code>BatteryInfoV5</code>](#BatteryInfoV5)
Get battery info of vehicle, using the v5 API.It supports vehicles with up to 3 batteries (batteryA, batteryB, batteryC)and contains additional data like total mileage per battery and energy consumption.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryInfoV5</code>](#BatteryInfoV5) - Battery info.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getBatteryHealth"></a>

#### client.getBatteryHealth(options) ⇒ [<code>BatteryInfoHealth</code>](#BatteryInfoHealth)
Get battery health of vehicle.Note, it supports max. 2 batteries (compartment A and B).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryInfoHealth</code>](#BatteryInfoHealth) - Battery info health.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getBatteryChart"></a>

#### client.getBatteryChart(options) ⇒ [<code>BatteryChart</code>](#BatteryChart)
Get battery chart data.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryChart</code>](#BatteryChart) - Battery chart information.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |
| options.bmsId | <code>number</code> | Selects the battery: 1: battery A / 2: battery B (vehicles with 2 batteries), 3: vehicles with 1 battery (as the NIU app does). |
| options.page | <code>number</code> | The page number selects the data. Start always with 1. |
| options.pageSize | <code>string</code> | 'A' or 'B'. Using 'B' instead of 'A' results in getting more data at once. |
| options.pageLength | <code>number</code> | [1; 2]. Controls whether the result contains a second array of data. |

<a name="niuCloudConnector.Client+getCyclingStatistics"></a>

#### client.getCyclingStatistics(options) ⇒ [<code>CyclingStatistics</code>](#CyclingStatistics)
Get riding statistics per day, week or month.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>CyclingStatistics</code>](#CyclingStatistics) - Riding statistics.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |
| [options.period] | <code>string</code> | Period: "day" (default), "week" or "month". |

<a name="niuCloudConnector.Client+getMotorInfo"></a>

#### client.getMotorInfo(options) ⇒ [<code>MotorData</code>](#MotorData)
Get motor info of vehicle.Note, the NIU app uses only the v5 API anymore, see getMotorInfoV5().

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>MotorData</code>](#MotorData) - Motor data.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getMotorInfoV5"></a>

#### client.getMotorInfoV5(options) ⇒ [<code>MotorDataV5</code>](#MotorDataV5)
Get motor info of vehicle, using the v5 API.It contains all data of getMotorInfo() and additional data like tirepressure, head light, charging time and dash cam status.Note, some values differ from the v3 API (e.g. lockStatus).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>MotorDataV5</code>](#MotorDataV5) - Motor data.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getTracks"></a>

#### client.getTracks(options) ⇒ [<code>Tracks</code>](#Tracks)
Get recorded tracks.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>Tracks</code>](#Tracks) - Tracks.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |
| options.index | <code>number</code> | Start from this index. |
| options.pageSize | <code>number</code> | Number of tracks. |

<a name="niuCloudConnector.Client+getTrackImage"></a>

#### client.getTrackImage(options) ⇒ [<code>TrackImage</code>](#TrackImage)
Get the map image of a track.The image URL is the track_thumb of a track, see getTracks().No session token is sent and only HTTPS URLs of NIU hosts are accepted,also for redirects.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>TrackImage</code>](#TrackImage) - Track image.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.url | <code>string</code> | Track image URL (track_thumb). |

<a name="niuCloudConnector.Client+getFirmwareVersion"></a>

#### client.getFirmwareVersion(options) ⇒ [<code>FirmwareVersion</code>](#FirmwareVersion)
Get firmware version.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>FirmwareVersion</code>](#FirmwareVersion) - Firmware version.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getUpdateInfo"></a>

#### client.getUpdateInfo(options) ⇒ [<code>UpdateInfo</code>](#UpdateInfo)
Get update information (e.g. centre control battery).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>UpdateInfo</code>](#UpdateInfo) - Update information.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getSmartServiceStatus"></a>

#### client.getSmartServiceStatus(options) ⇒ [<code>SmartServiceStatus</code>](#SmartServiceStatus)
Get the status of the NIU smart service (cloud subscription) of a vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>SmartServiceStatus</code>](#SmartServiceStatus) - Smart service status.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getRideStat"></a>

#### client.getRideStat(options) ⇒ [<code>RideStat</code>](#RideStat)
Get the riding statistics of this and last week.Note: the mileage values may be sent as number or as string.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>RideStat</code>](#RideStat) - Riding statistics.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getTirePressure"></a>

#### client.getTirePressure(options) ⇒ [<code>TirePressure</code>](#TirePressure)
Get the real time tire pressure and temperature (vehicles with tire gauge).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>TirePressure</code>](#TirePressure) - Tire pressure.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getPowerStatus"></a>

#### client.getPowerStatus(options) ⇒ [<code>PowerStatus</code>](#PowerStatus)
Get the power status of the vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>PowerStatus</code>](#PowerStatus) - Power status.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getBatteryHistory"></a>

#### client.getBatteryHistory(options) ⇒ [<code>BatteryHistory</code>](#BatteryHistory)
Get the current and former batteries of the vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryHistory</code>](#BatteryHistory) - Battery history.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getVehicleCondition"></a>

#### client.getVehicleCondition(options) ⇒ [<code>VehicleCondition</code>](#VehicleCondition)
Get the vehicle condition (diagnosis cards, as shown in the NIU app).

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>VehicleCondition</code>](#VehicleCondition) - Vehicle condition.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getUnreadMessages"></a>

#### client.getUnreadMessages(options) ⇒ [<code>UnreadMessages</code>](#UnreadMessages)
Get the number of unread vehicle messages (e.g. alarms) and the latest message.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>UnreadMessages</code>](#UnreadMessages) - Unread messages.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.AccountBaseUrl"></a>

### niuCloudConnector.AccountBaseUrl
URL to NIU login, used for retrieving an access token.

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.AppApiBaseUrl"></a>

### niuCloudConnector.AppApiBaseUrl
URL to the NIU app API.

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.DefaultRequestTimeout"></a>

### niuCloudConnector.DefaultRequestTimeout
Default timeout of a single HTTP request in ms.

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.TrackImageDomains"></a>

### niuCloudConnector.TrackImageDomains
Domains, a track image may be downloaded from (incl. their subdomains).

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.TrackImageMaxSize"></a>

### niuCloudConnector.TrackImageMaxSize
Max. size of a track image in byte.

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.CyclingStatisticsPeriods"></a>

### niuCloudConnector.CyclingStatisticsPeriods
Riding statistics periods and their NIU cloud "sortby" value.

**Kind**: static property of [<code>niuCloudConnector</code>](#niuCloudConnector)  
<a name="niuCloudConnector.isTrustedImageUrl"></a>

### niuCloudConnector.isTrustedImageUrl(url) ⇒ <code>boolean</code>
Checks whether the URL is a HTTPS URL of a NIU domain.

**Kind**: static method of [<code>niuCloudConnector</code>](#niuCloudConnector)  
**Returns**: <code>boolean</code> - If trusted, it will return true otherwise false.  

| Param | Type | Description |
| --- | --- | --- |
| url | <code>URL</code> | URL to check. |

<a name="Error"></a>

## Error : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type |
| --- | --- |
| error | <code>Object</code> | 
| [error.message] | <code>string</code> | 

<a name="Token"></a>

## Token : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>string</code> | Session token |

<a name="Vehicles"></a>

## Vehicles : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Array.&lt;Object&gt;</code> | Response data |
| result.sn | <code>string</code> | Vehicle serial number |
| result.specialEdition | <code>string</code> | ? |
| result.vehicleColorImg | <code>string</code> | URL to vehicle color image |
| result.vehicleLogoImg | <code>string</code> | URL to vehicle logo image |
| result.vehicleTypeId | <code>string</code> | Vehicle type id |
| result.indexHeaderBg | <code>string</code> | URL to background image |
| result.scootorImg | <code>string</code> | URL to vehicle image |
| result.batteryInfoBg | <code>string</code> | URL to battery info background image |
| result.myPageHeaderBg | <code>string</code> | URL to my page header background |
| result.listScooterImg | <code>string</code> | URL to scooter list background image |
| result.name | <code>string</code> | Vehicle name, given by the user |
| result.frameNo | <code>string</code> | Vehicle identification number (VIN) |
| result.engineNo | <code>string</code> | Engine identification number |
| result.isSelected | <code>boolean</code> | ? |
| result.isMaster | <code>boolean</code> | ? |
| result.bindNum | <code>number</code> | ? |
| result.renovated | <code>boolean</code> | ? |
| result.bindDate | <code>number</code> | ? timestamp in epoch unix timestamp format (13 digits) |
| result.isShow | <code>boolean</code> | ? |
| result.isLite | <code>boolean</code> | ? |
| result.gpsTimestamp | <code>number</code> | GPS timestamp in epoch unix timestamp format (13 digits) |
| result.infoTimestamp | <code>number</code> | Info timestamp in epoch unix timestamp format (13 digits) |
| result.productType | <code>string</code> | Product type, e.g. "native" |
| result.process | <code>string</code> | ? |
| result.brand | <code>string</code> | ? |
| result.isDoubleBattery | <code>boolean</code> | Vehicle has one or two batteries |
| result.features | <code>Array.&lt;Object&gt;</code> | List of features |
| result.features.featureName | <code>string</code> | Feature name |
| result.features.isSupport | <code>boolean</code> | ? |
| result.features.switch_status | <code>string</code> | ? |
| result.type | <code>string</code> | Vehicle model, e.g. "NGT  Black with Red Stripes" |

<a name="VehicleDetail"></a>

## VehicleDetail : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data (only the main properties are listed) |
| result.sn_id | <code>string</code> | Vehicle serial number |
| result.scooter_name | <code>string</code> | Vehicle name, given by the user |
| result.sku_name | <code>string</code> | Vehicle model |
| result.product_type | <code>string</code> | Product type |
| result.carframe_id | <code>string</code> | Vehicle identification number (VIN) |
| result.engine_num | <code>string</code> | Engine identification number |
| result.battery_nums | <code>number</code> | Number of batteries (1, 2 or 3) |
| result.is_double_battery | <code>boolean</code> | Vehicle has two batteries |
| result.is_battery_li | <code>boolean</code> | Lithium battery |
| result.battery_capacity | <code>string</code> | Battery capacity |
| result.battery_specification | <code>string</code> | Battery specification |
| result.battery_cycle | <code>number</code> | Battery charging cycles |
| result.battery_level | <code>number</code> | Battery level in percent |
| result.estimated_mileage | <code>number</code> | Estimated mileage in km |
| result.mileage | <code>number</code> | Total mileage |
| result.BMS_firmware_ver | <code>string</code> | BMS firmware version |
| result.soft_version | <code>string</code> | Software version |
| result.device_version | <code>string</code> | Device version |
| result.scooter_location_city | <code>string</code> | City of the vehicle location (personal data) |
| result.bind_count | <code>number</code> | Number of bound users |
| result.bind_date | <code>number</code> | Bind date in unix timestamp epoch format (13 digits) |
| result.isMaster | <code>boolean</code> | Is the user the vehicle owner |
| result.features | <code>Array.&lt;Object&gt;</code> | List of features |
| result.features.featureName | <code>string</code> | Feature name |
| result.features.isSupport | <code>boolean</code> | Feature is supported |
| result.features.switch_status | <code>string</code> | Feature switch status |
| result.speed_unit | <code>string</code> | Speed unit |
| result.gb_standard | <code>number</code> | ? |

<a name="VehiclePos"></a>

## VehiclePos : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.lat | <code>number</code> | Latitude in decimal degree (WGS 84) |
| result.lng | <code>number</code> | Longitude in decimal degree (WGS 84) |
| result.timestamp | <code>number</code> | Timestamp in unix timestamp epoch format (13 digits) |
| result.gps | <code>number</code> | ? |
| result.gpsPrecision | <code>number</code> | GPS precision |

<a name="OverallTally"></a>

## OverallTally : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.bindDaysCount | <code>number</code> | Number of days the vehicle is at the customer |
| result.totalMileage | <code>number</code> | Total mileage in km |

<a name="TrackDetail"></a>

## TrackDetail : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.trackItems | <code>Array.&lt;Object&gt;</code> | Track items (end point at index 0), may be null if the NIU cloud provides no track points |
| result.trackItems.lng | <code>number</code> | Longitude in decimal degree (WGS 84) |
| result.trackItems.lat | <code>number</code> | Latitude in decimal degree (WGS 84) |
| result.trackItems.date | <code>number</code> | Date in unix timestamp epoch format (13 digits) |
| result.startPoint | <code>Object</code> | Start point |
| result.startPoint.lng | <code>string</code> | Longitude in decimal degree (WGS 84) |
| result.startPoint.lat | <code>string</code> | Latitude in decimal degree (WGS 84) |
| result.lastPoint | <code>Object</code> | Start point |
| result.lastPoint.lng | <code>string</code> | Longitude in decimal degree (WGS 84) |
| result.lastPoint.lat | <code>string</code> | Latitude in decimal degree (WGS 84) |
| result.startTime | <code>string</code> | Start time in unix timestamp epoch format (13 digits) |
| result.lastDate | <code>string</code> | Last time in unix timestamp epoch format (13 digits) |

<a name="CompartmentBatteryInfo"></a>

## CompartmentBatteryInfo : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| items | <code>Array.&lt;Object&gt;</code> | ? |
| items.x | <code>number</code> | ? |
| items.y | <code>number</code> | ? |
| items.z | <code>number</code> | ? |
| totalPoint | <code>number</code> | Number of items |
| bmsId | <code>string</code> | Battery management identification number |
| isConnected | <code>boolean</code> | Is battery connected or not |
| batteryCharging | <code>number</code> | State of charge in percent |
| chargedTimes | <code>string</code> | Charging cycles |
| temperature | <code>number</code> | Battery temperature in degree celsius |
| temperatureDesc | <code>string</code> | Battery temperature status |
| energyConsumedTody | <code>number</code> | Energy consumption of today |
| gradeBattery | <code>string</code> | Battery grade points |

<a name="BatteryInfo"></a>

## BatteryInfo : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.batteries | <code>Object</code> | Batteries |
| result.batteries.compartmentA | [<code>CompartmentBatteryInfo</code>](#CompartmentBatteryInfo) | Battery of compartment A |
| [result.batteries.compartmentB] | [<code>CompartmentBatteryInfo</code>](#CompartmentBatteryInfo) | Battery of compartment B |
| result.isCharging | <code>number</code> | Is charging |
| result.centreCtrlBattery | <code>string</code> | Centre control battery |
| result.batteryDetail | <code>boolean</code> | Battery detail |
| result.estimatedMileage | <code>number</code> | Estimated mileage in km |

<a name="BatteryInfoV5Battery"></a>

## BatteryInfoV5Battery : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| bms_id | <code>string</code> | Battery management system identification number |
| is_connected | <code>boolean</code> | Is battery connected or not |
| battery_charging | <code>number</code> | State of charge in percent |
| battery_cycle | <code>string</code> | Charging cycles |
| battery_total_mileage | <code>number</code> | Total mileage of the battery in m |
| battery_temperature | <code>number</code> | Battery temperature in degree celsius |
| temperature_desc | <code>string</code> | Battery temperature status, e.g. "normal" |
| bms_soh_rt | <code>string</code> | State of health (empty if not supported by the battery) |
| bms_bat_to_cap | <code>string</code> | ? (empty if not supported by the battery) |
| bms_self_disc_rt | <code>string</code> | Self discharge rate (empty if not supported by the battery) |
| bms_accumulated_dc_energy | <code>string</code> | Accumulated discharge energy (empty if not supported by the battery) |
| bms_accumulated_c_energy | <code>string</code> | Accumulated charge energy (empty if not supported by the battery) |
| bms_doop_dc_count | <code>string</code> | ? (empty if not supported by the battery) |
| bms_extreme_dc_timer | <code>string</code> | ? (empty if not supported by the battery) |
| bms_extreme_c_timer | <code>string</code> | ? (empty if not supported by the battery) |
| bms_rated_vlt | <code>string</code> | Rated voltage (empty if not supported by the battery) |

<a name="BatteryInfoV5"></a>

## BatteryInfoV5 : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.batteryA | [<code>BatteryInfoV5Battery</code>](#BatteryInfoV5Battery) | Battery A |
| [result.batteryB] | [<code>BatteryInfoV5Battery</code>](#BatteryInfoV5Battery) | Battery B (vehicles with 2 or 3 batteries) |
| [result.batteryC] | [<code>BatteryInfoV5Battery</code>](#BatteryInfoV5Battery) | Battery C (vehicles with 3 batteries) |
| result.battery_total_mileage | <code>string</code> | Total mileage in m |
| result.dynamic_estimated_mileage | <code>string</code> | Estimated mileage in km, based on the current consumption |
| result.standard_estimated_mileage | <code>string</code> | Estimated mileage in km, based on the standard consumption |
| result.current_power_consumption | <code>number</code> | Current power consumption |
| result.energy_consumption_Wh | <code>number</code> | Energy consumption in Wh |
| result.energy_consumption_perc | <code>number</code> | Energy consumption in percent |
| result.last_charge_num | <code>string</code> | State of charge in percent after the last charging |
| result.last_charge_time | <code>string</code> | Time of the last charging in unix timestamp epoch format (13 digits) |
| result.slave_battery_charging | <code>number</code> | ? |
| result.mos_battery_charging | <code>Array.&lt;number&gt;</code> | State of charge history of the last 30 days |
| result.OH_Km_battery_charging | <code>Array.&lt;number&gt;</code> | State of charge history of the last 100 km |
| result.battery_cycle_show | <code>boolean</code> | Battery cycles are available |
| result.battery_temperature_show | <code>boolean</code> | Battery temperature is available |

<a name="CompartmentBatteryInfoHealth"></a>

## CompartmentBatteryInfoHealth : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| bmsId | <code>string</code> | Battery management system identification number |
| isConnected | <code>boolean</code> | Is connected or not |
| gradeBattery | <code>string</code> | Battery grade points |
| faults | <code>Array.&lt;Object&gt;</code> | List of faults |
| healthRecords | <code>Array.&lt;Object&gt;</code> | List of health records |
| healthRecords.result | <code>string</code> | Battery lost grade points |
| healthRecords.chargeCount | <code>string</code> | Charging cycles |
| healthRecords.color | <code>string</code> | HTML color in #RGB format |
| healthRecords.time | <code>number</code> | Timestamp in unix timstamp epoch format (13 digits) |
| healthRecords.name | <code>string</code> | Name |

<a name="BatteryInfoHealth"></a>

## BatteryInfoHealth : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.batteries | <code>Object</code> | Batteries |
| result.batteries.compartmentA | [<code>CompartmentBatteryInfoHealth</code>](#CompartmentBatteryInfoHealth) | Battery compartment A |
| [result.batteries.compartmentB] | [<code>CompartmentBatteryInfoHealth</code>](#CompartmentBatteryInfoHealth) | Battery compratment B |
| result.isDoubleBattery | <code>boolean</code> | Vehicle has one or two batteries |

<a name="BatteryChartData"></a>

## BatteryChartData : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| m | <code>string</code> | Mileage in km |
| b | <code>string</code> | Battery SOC in percent |

<a name="BatteryChart"></a>

## BatteryChart : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.items1 | [<code>BatteryChartData</code>](#BatteryChartData) | Battery data 1 |
| [result.items2] | [<code>BatteryChartData</code>](#BatteryChartData) | Battery data 2 |
| result.isDoubleBattery | <code>boolean</code> | Vehicle has one or two batteries |

<a name="CyclingStatisticsItem"></a>

## CyclingStatisticsItem : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| date | <code>string</code> | Day "yyyymmdd" or period "yyyymmdd/yyyymmdd" (week, month) |
| everdayMileage | <code>string</code> | Mileage in km (numeric string) |
| ridingTime | <code>string</code> | Riding time in s (numeric string) |
| AvgSpeed | <code>string</code> | Average speed in km/h (numeric string) |
| maxSpeed | <code>string</code> | Max. speed in km/h (numeric string) |

<a name="CyclingStatistics"></a>

## CyclingStatistics : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.items | [<code>Array.&lt;CyclingStatisticsItem&gt;</code>](#CyclingStatisticsItem) | Statistics of the last 30 periods, newest first |

<a name="CompartmentMotorData"></a>

## CompartmentMotorData : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| bmsId | <code>string</code> | Battery management system identification number |
| isConnected | <code>boolean</code> | Battery is connected or not |
| batteryCharging | <code>number</code> | Battery is charging or not |
| gradeBattery | <code>string</code> | Battery grade points |

<a name="MotorData"></a>

## MotorData : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.isCharging | <code>number</code> | Is charging |
| result.lockStatus | <code>number</code> | Lock status |
| result.isAccOn | <code>number</code> | Is adaptive cruise control on or not |
| result.isFortificationOn | <code>number</code> | Is fortification on or not |
| result.isConnected | <code>boolean</code> | Is connected or not |
| result.postion | <code>Object</code> | Current position |
| result.postion.lat | <code>number</code> | Latitude in decimal degree (WGS 84) |
| result.postion.lng | <code>number</code> | Longitude in decimal degree (WGS 84) |
| result.hdop | <code>number</code> | Horizontal dilution of precision [0; 50]. A good HDOP is up to 2.5. For navigation a value up to 8 is acceptable. |
| result.time | <code>number</code> | Time in unix timestamp epoch format (13 digits) |
| result.batteries | <code>Object</code> | Batteries |
| result.batteries.compartmentA | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment A |
| [result.batteries.compartmentB] | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment B |
| [result.batteries.compartmentC] | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment C (vehicles with 3 batteries) |
| result.leftTime | <code>string</code> | Left time |
| result.estimatedMileage | <code>number</code> | Estimated mileage in km |
| result.gpsTimestamp | <code>number</code> | GPS timestamp in unix timestamp epoch format (13 digits) |
| result.infoTimestamp | <code>number</code> | Info timestamp in unix timestamp epoch format (13 digits) |
| result.nowSpeed | <code>number</code> | Current speed in km/h |
| result.batteryDetail | <code>boolean</code> | Battery detail |
| result.centreCtrlBattery | <code>number</code> | Centre control battery |
| result.ss_protocol_ver | <code>number</code> | SS protocol version |
| result.ss_online_sta | <code>string</code> | SS online status |
| result.gps | <code>number</code> | GPS signal strength |
| result.gsm | <code>number</code> | GSM signal strength |
| result.lastTrack | <code>Object</code> | Last track information |
| result.lastTrack.ridingTime | <code>number</code> | Riding time in s |
| result.lastTrack.distance | <code>number</code> | Distance in m |
| result.lastTrack.time | <code>number</code> | Timestamp in unix timestamp epoch format (13 digits) |

<a name="TireStatus"></a>

## TireStatus : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| power_low | <code>boolean</code> | Tire gauge battery low |
| pressure_low | <code>boolean</code> | Tire pressure too low |
| pressure_high | <code>boolean</code> | Tire pressure too high |
| temperature_low | <code>boolean</code> | Tire temperature too low |
| temperature_high | <code>boolean</code> | Tire temperature too high |
| leak | <code>boolean</code> | Tire leak detected |
| communication_failure | <code>boolean</code> | Tire gauge communication failure |
| paired | <code>boolean</code> | Tire gauge paired |
| connected | <code>boolean</code> | Tire gauge connected |

<a name="MotorDataV5"></a>

## MotorDataV5 : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.isCharging | <code>number</code> | Is charging |
| result.lockStatus | <code>number</code> | Lock status (observed: 1 when the vehicle is locked, while v3 reports 0) |
| result.isAccOn | <code>number</code> | Is ACC (ignition) on or not |
| result.isFortificationOn | <code>string</code> | Is fortification on or not (string in v5, number in v3) |
| result.isConnected | <code>boolean</code> | Is connected or not |
| result.postion | <code>Object</code> | Current position |
| result.postion.lat | <code>number</code> | Latitude in decimal degree (WGS 84) |
| result.postion.lng | <code>number</code> | Longitude in decimal degree (WGS 84) |
| result.hdop | <code>number</code> | Horizontal dilution of precision |
| result.time | <code>number</code> | Time in unix timestamp epoch format (13 digits) |
| result.batteries | <code>Object</code> | Batteries |
| result.batteries.compartmentA | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment A |
| [result.batteries.compartmentB] | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment B |
| [result.batteries.compartmentC] | [<code>CompartmentMotorData</code>](#CompartmentMotorData) | Battery compartment C (vehicles with 3 batteries) |
| result.leftTime | <code>string</code> | Left time |
| result.estimatedMileage | <code>number</code> | Estimated mileage in km |
| result.estimatedMileageRatio | <code>number</code> | ? |
| result.newEstimatedMileageRatio | <code>number</code> | ? |
| result.gpsTimestamp | <code>number</code> | GPS timestamp in unix timestamp epoch format (13 digits) |
| result.infoTimestamp | <code>number</code> | Info timestamp in unix timestamp epoch format (13 digits) |
| result.nowSpeed | <code>number</code> | Current speed in km/h |
| result.shakingValue | <code>number</code> | ? |
| result.locationType | <code>number</code> | ? |
| result.batteryDetail | <code>boolean</code> | Battery detail |
| result.battery_dynamic | <code>string</code> | ? |
| result.centreCtrlBattery | <code>number</code> | Centre control battery |
| result.ss_protocol_ver | <code>number</code> | SS protocol version |
| result.ss_online_sta | <code>string</code> | SS online status |
| result.gps | <code>number</code> | GPS signal strength |
| result.gsm | <code>number</code> | GSM signal strength |
| result.lastTrack | <code>Object</code> | Last track information |
| result.lastTrack.ridingTime | <code>number</code> | Riding time in s |
| result.lastTrack.distance | <code>number</code> | Distance in m |
| result.lastTrack.time | <code>number</code> | Timestamp in unix timestamp epoch format (13 digits) |
| result.is_cushion_lock_on | <code>boolean</code> | Is the seat (cushion) lock on |
| result.is_tire_gauge_connected | <code>boolean</code> | Is a tire gauge connected |
| result.frontend_tire_gauge_value | <code>number</code> | Front tire gauge value |
| result.backend_tire_gauge_value | <code>number</code> | Rear tire gauge value |
| result.front_wheel_id | <code>string</code> | Front tire gauge id |
| result.front_wheel_status | [<code>TireStatus</code>](#TireStatus) | Front tire status |
| result.front_wheel_pressure | <code>number</code> | Front tire pressure |
| result.back_wheel_id | <code>string</code> | Rear tire gauge id |
| result.back_wheel_status | [<code>TireStatus</code>](#TireStatus) | Rear tire status |
| result.back_wheel_pressure | <code>number</code> | Rear tire pressure |
| result.battery_cang_lock | <code>boolean</code> | Is the battery compartment lock on |
| result.cycling_model | <code>string</code> | Riding mode |
| result.alarm_sound_status | <code>boolean</code> | Alarm sound status |
| result.charging_time | <code>string</code> | Remaining charging time |
| result.battery_range | <code>string</code> | Battery range |
| result.low_power_mode_value | <code>string</code> | Low power mode |
| result.head_light_status | <code>string</code> | Head light status |
| result.ecu_bt_status | <code>number</code> | ECU bluetooth status |
| result.dash_cam_status | <code>Object</code> | Dash cam status |
| result.dash_cam_status.sentry_switch | <code>number</code> | Dash cam sentry mode switch |
| result.dash_cam_status.abnormal | <code>number</code> | Dash cam abnormal state |

<a name="Tracks"></a>

## Tracks : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.items | <code>Array.&lt;Object&gt;</code> | Track items array |
| result.items.id | <code>number</code> | Identification number |
| result.items.trackId | <code>string</code> | Track identification number |
| result.items.startTime | <code>number</code> | Start time in unix timestamp epoch format (13 digits) |
| result.items.endTime | <code>number</code> | Stop time in unix timestamp epoch format (13 digits) |
| result.items.distance | <code>number</code> | Distance in m |
| result.items.avespeed | <code>number</code> | Average speed in km/h |
| result.items.ridingtime | <code>number</code> | Riding time in s |
| result.items.type | <code>string</code> | Type |
| result.items.date | <code>number</code> | Date in the format yyyymmdd |
| result.items.startPoint | <code>Object</code> | Start point |
| result.items.startPoint.lng | <code>string</code> | Longitude in decimal degree (WGS 84) |
| result.items.startPoint.lat | <code>string</code> | Latitude in decimal degree (WGS 84) |
| result.items.lastPoint | <code>Object</code> | Start point |
| result.items.lastPoint.lng | <code>string</code> | Longitude in decimal degree (WGS 84) |
| result.items.lastPoint.lat | <code>string</code> | Latitude in decimal degree (WGS 84) |
| result.items.track_thumb | <code>string</code> | URL to maps thumbnail |
| result.items.power_consumption | <code>number</code> | Power consumption |
| result.items.meet_count | <code>number</code> | Meet count |

<a name="TrackImage"></a>

## TrackImage : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Track image |
| result.contentType | <code>string</code> | Image MIME type, e.g. "image/png" |
| result.data | <code>Buffer</code> | Image data |

<a name="FirmwareVersion"></a>

## FirmwareVersion : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.nowVersion | <code>string</code> | Current version |
| result.version | <code>string</code> | Current version |
| result.hardVersion | <code>string</code> | Current hard version |
| result.ss_protocol_ver | <code>number</code> | ? |
| result.byteSize | <code>string</code> | Byte size |
| result.date | <code>number</code> | Date |
| result.isSupportUpdate | <code>boolean</code> | Is the update mechanism supported? |
| result.needUpdate | <code>boolean</code> | Is update necessary? |
| result.otaDescribe | <code>string</code> | Over the air update description |

<a name="UpdateInfo"></a>

## UpdateInfo : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.csq | <code>number</code> | ? |
| result.centreCtrlBattery | <code>string</code> | Centre control battery |
| result.date | <code>number</code> | Current hard version |

<a name="SmartServiceStatus"></a>

## SmartServiceStatus : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.deadline | <code>string</code> | End date of the smart service in the format yyyy-mm-dd |
| result.remainingTime | <code>number</code> | Remaining days of the smart service |
| result.svip_deadline | <code>string</code> | End date of the SVIP service (empty if none) |
| result.vip_type | <code>string</code> | VIP type (empty if none) |

<a name="RideStat"></a>

## RideStat : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.mileage_this_week | <code>number</code> \| <code>string</code> | Mileage of this week in m |
| result.mileage_last_week | <code>number</code> \| <code>string</code> | Mileage of last week in m |
| result.mileage_total | <code>number</code> \| <code>string</code> | Total mileage in m |
| result.rank_change_last_week | <code>string</code> | Ranking change of last week |
| result.rank_change_num_last_week | <code>number</code> | Ranking change of last week (number) |

<a name="TireGauge"></a>

## TireGauge : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | Tire gauge id |
| lastupdate | <code>number</code> | Last update in unix timestamp epoch format (13 digits) |
| pressure | <code>number</code> | Tire pressure |
| temperature | <code>number</code> | Tire temperature |
| status | [<code>TireStatus</code>](#TireStatus) | Tire status |

<a name="TirePressure"></a>

## TirePressure : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.front | [<code>TireGauge</code>](#TireGauge) | Front tire |
| result.rear | [<code>TireGauge</code>](#TireGauge) | Rear tire |
| result.setting | <code>Object</code> | Alarm thresholds |
| result.setting.pressure_high | <code>number</code> | Max. tire pressure |
| result.setting.pressure_low | <code>number</code> | Min. tire pressure |
| result.setting.temperature_high | <code>number</code> | Max. tire temperature |
| result.setting.temperature_low | <code>number</code> | Min. tire temperature |

<a name="PowerStatus"></a>

## PowerStatus : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.status | <code>boolean</code> | Power status of the vehicle |

<a name="BatteryHistoryItem"></a>

## BatteryHistoryItem : <code>Object</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| id | <code>string</code> | Identification number |
| bms_id | <code>string</code> | Battery management system identification number |
| sku | <code>string</code> | Battery SKU |
| battery_type | <code>string</code> | Battery type |
| product_time | <code>string</code> | Production time |
| first_used_time | <code>number</code> | First usage in unix timestamp epoch format |
| end_used_time | <code>number</code> | End of usage in unix timestamp epoch format |

<a name="BatteryHistory"></a>

## BatteryHistory : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.current_list | [<code>Array.&lt;BatteryHistoryItem&gt;</code>](#BatteryHistoryItem) | Batteries currently used |
| result.history_list | [<code>Array.&lt;BatteryHistoryItem&gt;</code>](#BatteryHistoryItem) | Batteries used before (may be null) |

<a name="VehicleCondition"></a>

## VehicleCondition : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.items | <code>Array.&lt;Object&gt;</code> | Condition cards, as shown in the NIU app |
| result.items.id | <code>string</code> | Card id |
| result.items.desc | <code>string</code> | Card description |
| result.items.datas | <code>\*</code> | Card data |
| result.items.child_card | <code>\*</code> | Sub cards |
| result.items.support | <code>boolean</code> | Card is supported by the vehicle |

<a name="UnreadMessages"></a>

## UnreadMessages : <code>Promise</code>
**Kind**: global typedef  
**Properties**

| Name | Type | Description |
| --- | --- | --- |
| client | [<code>Client</code>](#niuCloudConnector.Client) | Client |
| result | <code>Object</code> | Response data |
| result.unReadCount | <code>number</code> | Number of unread messages |
| result.cardMsgTitle | <code>string</code> | Title of the latest message |
| result.cardMsgInfo | <code>string</code> | Text of the latest message |
| result.cardMsgType | <code>number</code> | Type of the latest message |
| result.cardMsgTime | <code>number</code> | Time of the latest message in unix timestamp epoch format (13 digits) |
| result.cardMsgNo | <code>string</code> | Number of the latest message |
| result.cardMsgStatus | <code>string</code> | Status of the latest message |
| result.isSentryMsg | <code>boolean</code> | Latest message is a sentry (alarm) message |
| result.canSetNoPush | <code>boolean</code> | Push notifications can be disabled |

