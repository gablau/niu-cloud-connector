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
        * [.getVehiclePos(options)](#niuCloudConnector.Client+getVehiclePos) ⇒ [<code>VehiclePos</code>](#VehiclePos)
        * [.getOverallTally(options)](#niuCloudConnector.Client+getOverallTally) ⇒ [<code>OverallTally</code>](#OverallTally)
        * [.getTrackDetail(options)](#niuCloudConnector.Client+getTrackDetail) ⇒ [<code>TrackDetail</code>](#TrackDetail)
        * [.getBatteryInfo(options)](#niuCloudConnector.Client+getBatteryInfo) ⇒ [<code>BatteryInfo</code>](#BatteryInfo)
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
    * [.getVehiclePos(options)](#niuCloudConnector.Client+getVehiclePos) ⇒ [<code>VehiclePos</code>](#VehiclePos)
    * [.getOverallTally(options)](#niuCloudConnector.Client+getOverallTally) ⇒ [<code>OverallTally</code>](#OverallTally)
    * [.getTrackDetail(options)](#niuCloudConnector.Client+getTrackDetail) ⇒ [<code>TrackDetail</code>](#TrackDetail)
    * [.getBatteryInfo(options)](#niuCloudConnector.Client+getBatteryInfo) ⇒ [<code>BatteryInfo</code>](#BatteryInfo)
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
User agent, used in HTTP request header.

**Kind**: instance property of [<code>Client</code>](#niuCloudConnector.Client)  
<a name="niuCloudConnector.Client+_appId"></a>

#### client.\_appId
APP id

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
Get a list of vehicles.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>Vehicles</code>](#Vehicles) - Vehicles.  
<a name="niuCloudConnector.Client+getVehiclePos"></a>

#### client.getVehiclePos(options) ⇒ [<code>VehiclePos</code>](#VehiclePos)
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

#### client.getTrackDetail(options) ⇒ [<code>TrackDetail</code>](#TrackDetail)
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
Get battery info of vehicle.

**Kind**: instance method of [<code>Client</code>](#niuCloudConnector.Client)  
**Returns**: [<code>BatteryInfo</code>](#BatteryInfo) - Battery info.  

| Param | Type | Description |
| --- | --- | --- |
| options | <code>Object</code> | Options. |
| options.sn | <code>string</code> | Vehicle serial number. |

<a name="niuCloudConnector.Client+getBatteryHealth"></a>

#### client.getBatteryHealth(options) ⇒ [<code>BatteryInfoHealth</code>](#BatteryInfoHealth)
Get battery health of vehicle.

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
| options.bmsId | <code>number</code> | Selects the battery (1: Battery A / 2: Battery B / 3: Battery ???). |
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
Get motor info of vehicle.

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
Get firmware version.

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

