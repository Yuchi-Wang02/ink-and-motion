# An almanac of daylight

[Open the packaged Tableau workbook](daylight.twbx) · [Download the 36 source rows](daylight.csv)

![Tableau dashboard showing twelve gold bands between sunrise and sunset in Oslo](preview.jpg)

Change the **City** dropdown from Oslo to Singapore or Washington, DC. Each gold band starts at sunrise and stops at sunset. The same 24-hour scale stays in place as the city changes. Hover over a band for its date and local event times.

The June band stretches across nearly nineteen hours in Oslo. In Singapore, June 15 and December 15 differ by just nine minutes. The shape that appears down the page comes entirely from the twelve intervals. The surrounding blue shows the hours outside the interval.

## Source and method

The U.S. Naval Observatory’s Astronomical Applications Department supplies computed sunrise and sunset for a date and geographic coordinate. The extract contains the fifteenth of every month in 2025, one row per city and date. These twelve dates show the seasonal pattern in each city. Monthly averages and the exact annual longest or shortest day require different sampling. [USNO API guide](https://aa.usno.navy.mil/data/api.html)

| Location | Latitude | Longitude | Standard offset |
| --- | ---: | ---: | ---: |
| Oslo | 59.91 | 10.75 | UTC+1 |
| Washington, DC | 38.90 | −77.04 | UTC−5 |
| Singapore | 1.35 | 103.82 | UTC+8 |

Each CSV row contains its USNO request URL. Read the `Rise` and `Set` events under `properties.data.sundata`. Convert both event times to minutes after midnight. Subtract rise from set for daylight in minutes. Divide the start and duration by 60 for Tableau’s native Gantt position and length. A fixed standard-time offset across the year keeps seasonal daylight variation separate from civil clock changes. [June 15 in Oslo, original response](https://aa.usno.navy.mil/api/rstt/oneday?date=2025-06-15&coords=59.91%2C10.75&tz=1)

| June 15 / December 15 | June duration | December duration |
| --- | ---: | ---: |
| Oslo | 18 h 47 m | 5 h 58 m |
| Washington, DC | 14 h 53 m | 9 h 27 m |
| Singapore | 12 h 12 m | 12 h 03 m |

The packaged workbook contains its Hyper extract and runs offline. The CSV includes the request coordinates and hourly offset so readers can reproduce the source data independently.

## Opening and checking the workbook

The workbook was opened in Tableau Desktop 2026.3 for macOS. Its City control was exercised for all three cities. Selecting the June line in Singapore displayed **2025-06-15**, **06:59** sunrise, **19:11** sunset and **12 h 12 m** of daylight. The two images are native exports of the same dashboard with different filter selections. [See the Singapore export](singapore.jpg)
