# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.0] - 2026-12-07

### Breaking changes
- Minimum Node version is 22.0.0
- Error messages changed: e.g. "Bad request." is now "Bad request (HTTP xxx).", and login, JSON and NIU cloud errors are no longer reported as "Fetch error."
- The session token (`client._token`) is no longer enumerable

### Added
- `getMotorInfoV5()`: motor info from the v5 API, with additional data (tires, head light, charging time, dash cam, ...)
- `getTrackImage()`: downloads the map image of a track (`track_thumb`), only from NIU HTTPS hosts, without session token
- `getCyclingStatistics()`: riding statistics per day, week or month (last 30 periods)
- `getSmartServiceStatus()`: end date and remaining days of the NIU smart service
- `getVehicleDetail()`: vehicle details, e.g. the number of batteries (`battery_nums`)
- `getBatteryInfoV5()`: battery info of vehicles with up to 3 batteries (`batteryA`, `batteryB`, `batteryC`)
- `getRideStat()`: mileage of this week, last week and total
- `getTirePressure()`: real time tire pressure and temperature
- `getPowerStatus()`: power status of the vehicle
- `getBatteryHistory()`: batteries currently used and used before
- `getVehicleCondition()`: vehicle condition cards, as shown in the NIU app
- `getUnreadMessages()`: number of unread vehicle messages and the latest message
- Test script reads the credentials from the environment (`NIU_ACCOUNT`, `NIU_PASSWORD`), e.g. `node --env-file=.env test/test.js`

### Security
- `createSessionToken()` no longer modifies the caller's options object (the password MD5 hash was left in it)
- Session token is no longer enumerable, so it is not leaked when a client, result or error object is serialized or logged
- Query string parameters are URL encoded
- HTTP requests have a timeout (default 30 s, configurable with `setRequestTimeout()`)
- Only `index.js` and `CHANGELOG.md` are published to npm (plus README, LICENSE and package.json)

### Fixed
- Errors are no longer all reported as "Fetch error.": login, HTTP, JSON and NIU cloud errors keep their own message
- Error description from the NIU cloud (`desc`, then `message`, then `trace`) is reported correctly
- Missing access token in the login response is detected
- JSDoc of the response types: properties are documented under `result`, as they are returned (based on the upstream fix)
- JSDoc: track `ridingtime` is in seconds, track `id`/`date` and v3 `isFortificationOn` are numbers, `trackItems` may be null
- Test script no longer crashes when the NIU cloud sends no track points, and no longer prints the whole session token

### Changed
- Increased minimum Node version to 22.0.0 (Node 18 and 20 are end of life)
- Debug mode documentation warns that responses contain personal data
- `getOverallTally()` and `getBatteryChart()` use the v5 API (`/v5/motor/overallTally`, `/v5/scooter/battery/chart`), like the current NIU app; the response is unchanged
- JSDoc: battery compartment C for vehicles with 3 batteries, `getBatteryInfo()`/`getBatteryHealth()` support max. 2 batteries
- `jsdoc` and `jsdoc-to-markdown` added as devDependencies, documentation regenerated
- Requests aligned with the NIU app 5.12.2: login, `getFirmwareVersion()` and `getUpdateInfo()` are sent form URL encoded, the session token is no longer sent in the body of `getTracks()` and `getTrackDetail()`
- User agent in the NIU app format (`manager/5.12.2 ...`) and app id of the international NIU app (`niu_8xt1afu6`); the app id of the NIU app for China (`niu_ktdrr960`) is noted in the source
- README (usage, functions, security notes, test) and security policy updated

### Deprecated
- `getVehiclePos()`: not used by the NIU app anymore, use `getMotorInfoV5()` (`postion`)
- `getTrackDetail()`: not used by the NIU app anymore, the track points are always empty

## [1.2.0] - 2025-04-10

### Changed
- Sync with original source code from [**niu-cloud-connector**](https://github.com/BlueAndi/niu-cloud-connector)
- Login with V3 api
- Small fix
- Rebuild docs


## [1.1.0] - 2024-01-27

### Changed
- Use native nodejs Fetch API
- Increased minimum Node version to 18.0.0
- Rebuild docs

### Removed
- **got** package dependency

## 1.0.0
- Original source code from [**niu-cloud-connector**](https://github.com/BlueAndi/niu-cloud-connector) by [Andreas Merkle](https://github.com/BlueAndi)


[Unreleased]: https://github.com/gablau/niu-cloud-connector/compare/2.0.0...HEAD
[2.0.0]: https://github.com/gablau/niu-cloud-connector/compare/1.2.0...2.0.0
[1.2.0]: https://github.com/gablau/niu-cloud-connector/compare/1.1.0...1.2.0
[1.1.0]: https://github.com/gablau/niu-cloud-connector/compare/1.0.0...1.1.0
