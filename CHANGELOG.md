# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](http://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `getMotorInfoV5()`: motor info from the v5 API, with additional data (tires, head light, charging time, dash cam, ...)
- `getTrackImage()`: downloads the map image of a track (`track_thumb`), only from NIU HTTPS hosts, without session token
- `getCyclingStatistics()`: riding statistics per day, week or month (last 30 periods)
- `getSmartServiceStatus()`: end date and remaining days of the NIU smart service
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


[Unreleased]: https://github.com/gablau/niu-cloud-connector/compare/1.2.0...HEAD
[1.2.0]: https://github.com/gablau/niu-cloud-connector/compare/1.1.0...1.2.0
[1.1.0]: https://github.com/gablau/niu-cloud-connector/compare/1.0.0...1.1.0
