// What the sky does, for the moon-phase and season tests: when the Moon's principal phases, the equinoxes, and the
// solstices are, and which hemisphere each time zone is in. The native demo uses it too. Needs Temporal.
//
// The instants come from the Jet Propulsion Laboratory's ephemeris DE421, through Skyfield 1.55 (geocentric apparent
// ecliptic longitudes of date, as the spec defines them), and not from the algorithms in Meeus's book that the spec's
// notes suggest and the polyfill uses. PyEphem, a second program with its own theory (VSOP87 and ELP 2000), agrees to
// within 3 seconds for every phase and 13 seconds for every equinox and solstice. The locations come from the Time
// Zone Database 2026f.
'use strict';

const PHASES = ['new-moon', 'waxing-crescent', 'first-quarter', 'waxing-gibbous', 'full-moon', 'waning-gibbous',
  'last-quarter', 'waning-crescent'];
const SEASONS = ['spring', 'summer', 'autumn', 'winter'];

// The instants of each year's principal phases in UTC, to the nearest minute, after the number of the first one: 0
// for a new moon, 1 a first quarter, 2 a full moon, 3 a last quarter. The others follow in that order.
const PRINCIPAL_PHASES = {
    2025: [1, `01-06T23:56 01-13T22:27 01-21T20:31 01-29T12:36 02-05T08:02 02-12T13:53 02-20T17:33 02-28T00:45 03-06T16:32
      03-14T06:55 03-22T11:29 03-29T10:58 04-05T02:15 04-13T00:22 04-21T01:36 04-27T19:31 05-04T13:52 05-12T16:56
      05-20T11:59 05-27T03:02 06-03T03:41 06-11T07:44 06-18T19:19 06-25T10:32 07-02T19:30 07-10T20:37 07-18T00:38
      07-24T19:11 08-01T12:41 08-09T07:55 08-16T05:12 08-23T06:07 08-31T06:25 09-07T18:09 09-14T10:33 09-21T19:54
      09-29T23:54 10-07T03:48 10-13T18:13 10-21T12:25 10-29T16:21 11-05T13:19 11-12T05:28 11-20T06:47 11-28T06:59
      12-04T23:14 12-11T20:52 12-20T01:43 12-27T19:10`],
    2026: [2, `01-03T10:03 01-10T15:48 01-18T19:52 01-26T04:47 02-01T22:09 02-09T12:43 02-17T12:01 02-24T12:28 03-03T11:38
      03-11T09:39 03-19T01:23 03-25T19:18 04-02T02:12 04-10T04:52 04-17T11:52 04-24T02:32 05-01T17:23 05-09T21:10
      05-16T20:01 05-23T11:11 05-31T08:45 06-08T10:01 06-15T02:54 06-21T21:55 06-29T23:57 07-07T19:29 07-14T09:44
      07-21T11:06 07-29T14:36 08-06T02:21 08-12T17:37 08-20T02:46 08-28T04:19 09-04T07:51 09-11T03:27 09-18T20:44
      09-26T16:49 10-03T13:25 10-10T15:50 10-18T16:13 10-26T04:12 11-01T20:28 11-09T07:02 11-17T11:48 11-24T14:54
      12-01T06:09 12-09T00:52 12-17T05:43 12-24T01:28 12-30T18:59`],
    2027: [0, `01-07T20:24 01-15T20:35 01-22T12:17 01-29T10:55 02-06T15:56 02-14T07:58 02-20T23:24 02-28T05:17 03-08T09:29
      03-15T16:25 03-22T10:44 03-30T00:54 04-06T23:51 04-13T22:57 04-20T22:27 04-28T20:18 05-06T10:59 05-13T04:44
      05-20T10:59 05-28T13:58 06-04T19:40 06-11T10:56 06-19T00:44 06-27T04:54 07-04T03:02 07-10T18:39 07-18T15:45
      07-26T16:55 08-02T10:05 08-09T04:54 08-17T07:29 08-25T02:27 08-31T17:41 09-07T18:31 09-15T23:04 09-23T10:20
      09-30T02:36 10-07T11:47 10-15T13:47 10-22T17:29 10-29T13:37 11-06T08:00 11-14T03:26 11-21T00:48 11-28T03:24
      12-06T05:22 12-13T16:09 12-20T09:11 12-27T20:12`],
    2028: [1, `01-05T01:40 01-12T04:03 01-18T19:26 01-26T15:13 02-03T19:11 02-10T15:04 02-17T08:08 02-25T10:37 03-04T09:02
      03-11T01:06 03-17T23:23 03-26T04:31 04-02T19:15 04-09T10:27 04-16T16:37 04-24T19:47 05-02T02:26 05-08T19:49
      05-16T10:43 05-24T08:16 05-31T07:37 06-07T06:09 06-15T04:27 06-22T18:28 06-29T12:11 07-06T18:11 07-14T20:57
      07-22T03:02 07-28T17:40 08-05T08:10 08-13T11:45 08-20T10:44 08-27T01:36 09-03T23:48 09-12T00:46 09-18T18:24
      09-25T13:10 10-03T16:25 10-11T11:57 10-18T02:57 10-25T04:53 11-02T09:17 11-09T21:26 11-16T13:18 11-24T00:15
      12-02T01:40 12-09T05:39 12-16T02:06 12-23T21:45 12-31T16:49`],
    2029: [3, `01-07T13:26 01-14T17:25 01-22T19:23 01-30T06:04 02-05T21:52 02-13T10:32 02-21T15:10 02-28T17:10 03-07T07:52
      03-15T04:19 03-23T07:33 03-30T02:26 04-05T19:52 04-13T21:40 04-21T19:50 04-28T10:37 05-05T09:48 05-13T13:42
      05-21T04:16 05-27T18:38 06-04T01:19 06-12T03:51 06-19T09:54 06-26T03:22 07-03T17:58 07-11T15:51 07-18T14:14
      07-25T13:36 08-02T11:15 08-10T01:56 08-16T18:55 08-24T01:51 09-01T04:33 09-08T10:44 09-15T01:29 09-22T16:29
      09-30T20:57 10-07T19:15 10-14T11:09 10-22T09:28 10-30T11:32 11-06T04:24 11-13T00:35 11-21T04:03 11-28T23:48
      12-05T14:52 12-12T17:50 12-20T22:47 12-28T09:49`],
    2030: [0, `01-04T02:50 01-11T14:06 01-19T15:54 01-26T18:14 02-02T16:08 02-10T11:49 02-18T06:20 02-25T01:58 03-04T06:35
      03-12T08:48 03-19T17:57 03-26T09:51 04-02T22:03 04-11T02:57 04-18T03:20 04-24T18:39 05-02T14:12 05-10T17:12
      05-17T11:19 05-24T04:57 06-01T06:21 06-09T03:36 06-15T18:41 06-22T17:20 06-30T21:34 07-08T11:02 07-15T02:12
      07-22T08:08 07-30T11:11 08-06T16:43 08-13T10:44 08-21T01:15 08-28T23:07 09-04T21:56 09-11T21:18 09-19T19:57
      09-27T09:55 10-04T03:56 10-11T10:47 10-19T14:50 10-26T20:17 11-02T11:56 11-10T03:30 11-18T08:32 11-25T06:47
      12-01T22:57 12-09T22:40 12-18T00:01 12-24T17:32 12-31T13:36`],
    2031: [2, `01-08T18:26 01-16T12:47 01-23T04:31 01-30T07:43 02-07T12:46 02-14T22:50 02-21T15:49 03-01T04:02 03-09T04:30
      03-16T06:36 03-23T03:49 03-31T00:32 04-07T17:21 04-14T12:58 04-21T16:57 04-29T19:19 05-07T03:40 05-13T19:07
      05-21T07:17 05-29T11:20 06-05T11:59 06-12T02:21 06-19T22:25 06-28T00:19 07-04T19:01 07-11T11:50 07-19T13:40
      07-27T10:35 08-03T01:46 08-10T00:24 08-18T04:32 08-25T18:40 09-01T09:21 09-08T16:14 09-16T18:47 09-24T01:20
      09-30T18:58 10-08T10:50 10-16T08:21 10-23T07:36 10-30T07:33 11-07T07:02 11-14T21:10 11-21T14:45 11-28T23:18
      12-07T03:20 12-14T09:06 12-21T00:01 12-28T17:33`],
    2032: [3, `01-05T22:04 01-12T20:07 01-19T12:14 01-27T12:53 02-04T13:49 02-11T06:24 02-18T03:29 02-26T07:43 03-05T01:47
      03-11T16:25 03-18T20:57 03-27T00:46 04-03T10:10 04-10T02:40 04-17T15:24 04-25T15:10 05-02T16:02 05-09T13:36
      05-17T09:43 05-25T02:37 05-31T20:51 06-08T01:32 06-16T03:00 06-23T11:33 06-30T02:12 07-07T14:42 07-15T18:32
      07-22T18:52 07-29T09:25 08-06T05:12 08-14T07:51 08-21T01:47 08-27T19:33 09-04T20:57 09-12T18:49 09-19T09:30
      09-26T09:12 10-04T13:26 10-12T03:48 10-18T18:58 10-26T02:29 11-03T05:45 11-10T11:33 11-17T06:42 11-24T22:48
      12-02T20:53 12-09T19:09 12-16T20:49 12-24T20:39`],
    2033: [0, `01-01T10:17 01-08T03:34 01-15T13:07 01-23T17:46 01-30T22:00 02-06T13:34 02-14T07:04 02-22T11:53 03-01T08:24
      03-08T01:27 03-16T01:37 03-24T01:50 03-30T17:52 04-06T15:14 04-14T19:17 04-22T11:42 04-29T02:46 05-06T06:45
      05-14T10:43 05-21T18:29 05-28T11:37 06-04T23:39 06-12T23:19 06-19T23:30 06-26T21:07 07-04T17:12 07-12T09:29
      07-19T04:07 07-26T08:13 08-03T10:26 08-10T18:08 08-17T09:43 08-24T21:40 09-02T02:24 09-09T02:21 09-15T17:34
      09-23T13:40 10-01T16:33 10-08T10:58 10-15T04:48 10-23T07:28 10-31T04:46 11-06T20:32 11-13T20:09 11-22T01:39
      11-29T15:15 12-06T07:22 12-13T15:28 12-21T18:47 12-29T00:20`],
    2034: [2, `01-04T19:47 01-12T13:17 01-20T10:02 01-27T08:32 02-03T10:05 02-11T11:09 02-18T23:10 02-25T16:34 03-05T02:10
      03-13T06:44 03-20T10:15 03-27T01:19 04-03T19:19 04-11T22:45 04-18T19:26 04-25T11:35 05-03T12:16 05-11T10:56
      05-18T03:13 05-24T23:58 06-02T03:54 06-09T19:44 06-16T10:26 06-23T14:35 07-01T17:45 07-09T01:59 07-15T18:15
      07-23T07:05 07-31T05:55 08-07T06:50 08-14T03:53 08-22T00:43 08-29T16:49 09-05T11:41 09-12T16:14 09-20T18:40
      09-28T02:57 10-04T18:05 10-12T07:33 10-20T12:03 10-27T12:43 11-03T03:27 11-11T01:16 11-19T04:02 11-25T22:32
      12-02T16:46 12-10T20:14 12-18T17:45 12-25T08:55`],
    2035: [3, `01-01T10:01 01-09T15:03 01-17T04:45 01-23T20:17 01-31T06:03 02-08T08:22 02-15T13:17 02-22T08:54 03-02T03:01
      03-09T23:10 03-16T20:15 03-23T22:42 03-31T23:07 04-08T10:58 04-15T02:55 04-22T13:21 04-30T16:54 05-07T20:04
      05-14T10:29 05-22T04:26 05-30T07:31 06-06T03:21 06-12T19:50 06-20T19:38 06-28T18:43 07-05T09:59 07-12T07:33
      07-20T10:37 07-28T02:56 08-03T17:12 08-10T21:53 08-19T01:00 08-26T09:08 09-02T02:00 09-09T14:47 09-17T14:24
      09-24T14:40 10-01T13:07 10-09T09:49 10-17T02:36 10-23T20:57 10-31T02:59 11-08T05:51 11-15T13:49 11-22T05:16
      11-29T19:38 12-08T01:05 12-15T00:33 12-21T16:29 12-29T14:31`],
    2036: [1, `01-06T17:48 01-13T11:16 01-20T06:46 01-28T10:17 02-05T07:01 02-11T22:09 02-18T23:47 02-27T04:59 03-05T16:49
      03-12T09:10 03-19T18:39 03-27T20:57 04-04T00:03 04-10T20:23 04-18T14:06 04-26T09:33 05-03T05:54 05-10T08:10
      05-18T08:40 05-25T19:17 06-01T11:34 06-08T21:02 06-17T01:03 06-24T03:10 06-30T18:13 07-08T11:19 07-16T14:40
      07-23T10:17 07-30T02:56 08-07T02:49 08-15T01:36 08-21T17:35 08-28T14:43 09-05T18:46 09-13T10:29 09-20T01:52
      09-27T06:13 10-05T10:15 10-12T18:09 10-19T11:50 10-27T01:14 11-04T00:44 11-11T01:29 11-18T00:15 11-25T22:28
      12-03T14:09 12-10T09:19 12-17T15:35 12-25T19:45`],
    2037: [2, `01-02T02:35 01-08T18:29 01-16T09:34 01-24T14:55 01-31T14:04 02-07T05:44 02-15T04:54 02-23T06:41 03-02T00:28
      03-08T19:25 03-16T23:36 03-24T18:40 03-31T09:54 04-07T11:25 04-15T16:08 04-23T03:12 04-29T18:54 05-07T04:56
      05-15T05:54 05-22T09:09 05-29T04:24 06-05T22:49 06-13T17:10 06-20T13:45 06-27T15:20 07-05T16:01 07-13T02:32
      07-19T18:31 07-27T04:15 08-04T07:51 08-11T10:42 08-18T01:00 08-25T19:09 09-02T22:03 09-09T18:26 09-16T10:36
      09-24T11:32 10-02T10:29 10-09T02:35 10-16T00:16 10-24T04:37 10-31T21:07 11-07T12:03 11-14T17:59 11-22T21:35
      11-30T06:07 12-06T23:38 12-14T14:42 12-22T13:39 12-29T14:05`],
    2038: [0, `01-05T13:41 01-13T12:34 01-21T04:00 01-27T22:01 02-04T05:52 02-12T09:30 02-19T16:09 02-26T06:56 03-05T23:15
      03-14T03:42 03-21T02:10 03-27T17:36 04-04T16:43 04-12T18:02 04-19T10:36 04-26T06:15 05-04T09:20 05-12T04:18
      05-18T18:24 05-25T20:44 06-03T00:24 06-10T11:11 06-17T02:31 06-24T12:40 07-02T13:32 07-09T16:01 07-16T11:48
      07-24T05:40 08-01T00:40 08-07T20:22 08-14T22:57 08-22T23:12 08-30T10:13 09-06T01:51 09-13T12:24 09-21T16:27
      09-28T18:58 10-05T09:52 10-13T04:22 10-21T08:23 10-28T03:53 11-03T21:24 11-11T22:27 11-19T22:10 11-26T13:47
      12-03T12:46 12-11T17:30 12-19T09:29 12-26T01:02`],
    2039: [1, `01-02T07:37 01-10T11:46 01-17T18:42 01-24T13:36 02-01T04:45 02-09T03:39 02-16T02:36 02-23T03:18 03-03T02:15
      03-10T16:35 03-17T10:08 03-24T18:00 04-01T21:55 04-09T02:53 04-15T18:07 04-23T09:35 05-01T14:07 05-08T11:20
      05-15T03:17 05-23T01:38 05-31T02:25 06-06T18:48 06-13T14:17 06-21T17:21 06-29T11:17 07-06T02:04 07-13T03:38
      07-21T07:54 07-28T17:50 08-04T09:57 08-11T19:36 08-19T20:51 08-26T23:16 09-02T19:24 09-10T13:46 09-18T08:23
      09-25T04:53 10-02T07:23 10-10T09:00 10-17T19:09 10-24T11:51 10-31T22:36 11-09T03:46 11-16T05:46 11-22T21:17
      11-30T16:50 12-08T20:45 12-15T16:32 12-22T10:02 12-30T12:38`],
    2040: [3, `01-07T11:06 01-14T03:25 01-21T02:21 01-29T07:55 02-05T22:33 02-12T14:24 02-19T21:34 02-28T01:00 03-06T07:19
      03-13T01:46 03-20T17:59 03-28T15:12 04-04T14:06 04-11T14:00 04-19T13:38 04-27T02:38 05-03T20:00 05-11T03:28
      05-19T07:01 05-26T11:47 06-02T02:17 06-09T18:03 06-17T21:32 06-24T19:19 07-01T10:18 07-09T09:15 07-17T09:16
      07-24T02:06 07-30T21:06 08-08T00:26 08-15T18:36 08-22T09:10 08-29T11:17 09-06T15:14 09-14T02:08 09-20T17:43
      09-28T04:41 10-06T05:26 10-13T08:41 10-20T04:50 10-28T00:27 11-04T18:56 11-11T15:23 11-18T19:06 11-26T21:08
      12-04T07:33 12-10T23:30 12-18T12:16 12-26T17:02`],
    2041: [0, `01-02T19:08 01-09T10:06 01-17T07:11 01-25T10:33 02-01T05:43 02-07T23:40 02-16T02:21 02-24T00:29 03-02T15:39
      03-09T15:51 03-17T20:19 03-25T10:32 04-01T01:30 04-08T09:39 04-16T12:01 04-23T17:24 04-30T11:46 05-08T03:54
      05-16T00:52 05-22T22:26 05-29T22:56 06-06T21:41 06-14T10:59 06-21T03:12 06-28T11:17 07-06T14:13 07-13T19:01
      07-20T09:13 07-28T01:02 08-05T04:53 08-12T02:05 08-18T17:43 08-26T16:16 09-03T17:19 09-10T09:24 09-17T05:33
      09-25T08:41 10-03T03:33 10-09T18:03 10-16T21:05 10-25T01:30 11-01T12:05 11-08T04:44 11-15T16:06 11-23T17:37
      11-30T19:49 12-07T17:42 12-15T13:33 12-23T08:06 12-30T03:46`],
    2042: [2, `01-06T08:54 01-14T11:25 01-21T20:42 01-28T12:49 02-05T01:58 02-13T07:16 02-20T07:39 02-26T23:29 03-06T20:10
      03-14T23:21 03-21T17:23 03-28T12:00 04-05T14:16 04-13T11:09 04-20T02:19 04-27T02:19 05-05T06:49 05-12T19:18
      05-19T10:55 05-26T18:18 06-03T20:48 06-11T01:00 06-17T19:48 06-25T11:29 07-03T08:09 07-10T05:38 07-17T05:52
      07-25T05:02 08-01T17:33 08-08T10:35 08-15T18:01 08-23T21:56 08-31T02:02 09-06T17:09 09-14T08:50 09-22T13:21
      09-29T10:34 10-06T02:35 10-14T02:03 10-22T02:53 10-28T19:48 11-04T15:51 11-12T20:28 11-20T14:31 11-27T06:06
      12-04T09:19 12-12T14:30 12-20T00:28 12-26T17:43`],
    2043: [3, `01-03T06:08 01-11T06:53 01-18T09:05 01-25T06:57 02-02T04:15 02-09T21:08 02-16T17:00 02-23T21:58 03-04T01:07
      03-11T09:09 03-18T01:03 03-25T14:26 04-02T18:56 04-09T19:07 04-16T10:09 04-24T07:23 05-02T08:59 05-09T03:21
      05-15T21:05 05-23T23:37 05-31T19:25 06-07T10:35 06-14T10:19 06-22T14:21 06-30T02:53 07-06T17:51 07-14T01:47
      07-22T03:24 07-29T08:23 08-05T02:23 08-12T18:57 08-20T15:05 08-27T13:09 09-03T13:17 09-11T13:01 09-19T01:47
      09-25T18:40 10-03T03:12 10-11T07:05 10-18T11:56 10-25T02:28 11-01T19:58 11-10T00:13 11-16T21:53 11-23T13:46
      12-01T14:37 12-09T15:28 12-16T08:02 12-23T05:05 12-31T09:48`],
    2044: [1, `01-08T04:02 01-14T18:51 01-21T23:47 01-30T04:05 02-06T13:46 02-13T06:42 02-20T20:20 02-28T20:12 03-06T21:17
      03-13T19:41 03-21T16:53 03-29T09:26 04-05T03:45 04-12T09:39 04-20T11:49 04-27T19:42 05-04T10:28 05-12T00:17
      05-20T04:02 05-27T03:40 06-02T18:34 06-10T15:16 06-18T17:00 06-25T10:24 07-02T04:49 07-10T06:22 07-18T02:47
      07-24T17:11 07-31T17:40 08-08T21:14 08-16T10:03 08-23T01:06 08-30T09:19 09-07T11:25 09-14T15:58 09-21T11:04
      09-29T03:31 10-07T00:30 10-13T21:53 10-20T23:37 10-28T23:28 11-05T12:27 11-12T05:10 11-19T14:58 11-27T19:36
      12-04T23:34 12-11T14:52 12-19T08:53 12-27T14:00`],
    2045: [2, `01-03T10:21 01-10T03:32 01-18T04:26 01-26T05:09 02-01T21:06 02-08T19:03 02-16T23:51 02-24T16:37 03-03T07:53
      03-10T12:50 03-18T17:15 03-26T00:56 04-01T18:43 04-09T07:52 04-17T07:27 04-24T07:12 05-01T05:52 05-09T02:51
      05-16T18:27 05-23T12:38 05-30T17:53 06-07T20:23 06-15T03:05 06-21T18:29 06-29T07:16 07-07T11:31 07-14T10:28
      07-21T01:52 07-28T22:11 08-05T23:57 08-12T17:39 08-19T11:55 08-27T14:08 09-04T10:04 09-11T01:28 09-18T01:30
      09-26T06:12 10-03T18:32 10-10T10:37 10-17T18:55 10-25T21:31 11-02T02:10 11-08T21:49 11-16T15:26 11-24T11:44
      12-01T09:47 12-08T11:41 12-16T13:08 12-24T00:49 12-30T18:11`],
};

// The March equinox, June solstice, September equinox, and December solstice of each year in UTC, to the nearest minute.
const EQUINOXES_AND_SOLSTICES = {
    2025: '03-20T09:01 06-21T02:42 09-22T18:19 12-21T15:03',
    2026: '03-20T14:46 06-21T08:25 09-23T00:05 12-21T20:50',
    2027: '03-20T20:25 06-21T14:11 09-23T06:02 12-22T02:42',
    2028: '03-20T02:17 06-20T20:02 09-22T11:45 12-21T08:20',
    2029: '03-20T08:02 06-21T01:48 09-22T17:39 12-21T14:14',
    2030: '03-20T13:52 06-21T07:31 09-22T23:27 12-21T20:10',
    2031: '03-20T19:41 06-21T13:17 09-23T05:15 12-22T01:56',
    2032: '03-20T01:22 06-20T19:09 09-22T11:11 12-21T07:56',
    2033: '03-20T07:23 06-21T01:01 09-22T16:52 12-21T13:46',
    2034: '03-20T13:18 06-21T06:44 09-22T22:40 12-21T19:34',
    2035: '03-20T19:03 06-21T12:33 09-23T04:39 12-22T01:31',
    2036: '03-20T01:03 06-20T18:32 09-22T10:23 12-21T07:13',
    2037: '03-20T06:50 06-21T00:22 09-22T16:13 12-21T13:08',
    2038: '03-20T12:41 06-21T06:09 09-22T22:02 12-21T19:02',
    2039: '03-20T18:32 06-21T11:57 09-23T03:50 12-22T00:41',
    2040: '03-20T00:12 06-20T17:46 09-22T09:45 12-21T06:33',
    2041: '03-20T06:07 06-20T23:36 09-22T15:27 12-21T12:18',
    2042: '03-20T11:53 06-21T05:16 09-22T21:12 12-21T18:04',
    2043: '03-20T17:28 06-21T10:58 09-23T03:07 12-22T00:01',
    2044: '03-19T23:21 06-20T16:51 09-22T08:48 12-21T05:44',
    2045: '03-20T05:08 06-20T22:34 09-22T14:33 12-21T11:35',
};

const MINUTE = 60_000;
const DAY = 86_400_000;
// How far an instant that a correct user agent uses may be from the one in the tables, in ms. "User agents must place
// the instants of the principal phases within one minute of their true times" (#moon-phase-feature), and the same for
// the equinoxes and solstices (#season-feature); the tables are rounded, which adds half a minute; and the rest is for
// leap seconds that aren't known yet.
const TOLERANCE = 2 * MINUTE;

const instants = (year, text) => text.split(/\s+/).map((instant) => Date.parse(`${year}-${instant}Z`));

const PHASE_TABLE = Object.entries(PRINCIPAL_PHASES).flatMap(([year, [first, text]]) =>
  instants(year, text).map((at, i) => ({ at, phase: (first + i) % 4 })));

// The principal phases around a moment, in order, and how far off they can be. Outside the tables they come from the
// mean cycle of the Moon, which the true phases never leave by as much as a day.
function principal_phases(ms) {
  if (ms > PHASE_TABLE[0].at + 2 * DAY && ms < PHASE_TABLE.at(-1).at - 2 * DAY) {
    const next = PHASE_TABLE.findIndex(({ at }) => at > ms + 2 * DAY);
    return { phases: PHASE_TABLE.slice(Math.max(0, next - 3), next + 1), slack: TOLERANCE };
  }
  const QUARTER = 29.530588861 * DAY / 4;
  const first = Date.UTC(2000, 0, 6, 14, 20); // The mean new moon of January 2000.
  const n = Math.floor((ms - first) / QUARTER);
  return {
    phases: [-3, -2, -1, 0, 1, 2, 3].map((i) => ({ at: first + (n + i) * QUARTER, phase: (((n + i) % 4) + 4) % 4 })),
    slack: DAY,
  };
}

// The March equinox, June solstice, September equinox, and December solstice of a year, and how far off they can be.
// Outside the tables they come from the mean length of each one's year, which is right to within an hour from 1900 to
// 2150.
function equinoxes_and_solstices(year) {
  if (EQUINOXES_AND_SOLSTICES[year]) return { edges: instants(year, EQUINOXES_AND_SOLSTICES[year]), slack: TOLERANCE };
  const mean = [['2000-03-20T07:33Z', 365.242374], ['2000-06-21T01:45Z', 365.241626], ['2000-09-22T17:22Z', 365.242018],
    ['2000-12-21T13:33Z', 365.242740]];
  return { edges: mean.map(([in_2000, days]) => Date.parse(in_2000) + (year - 2000) * days * DAY), slack: 60 * MINUTE };
}

const local_date = (ms, zone) => Temporal.Instant.fromEpochMilliseconds(Math.round(ms)).toZonedDateTimeISO(zone).toPlainDate();
const compare_dates = (a, b) => Temporal.PlainDate.compare(a, b);

// The values that moon-phase may have on the date of a Temporal.ZonedDateTime, in its time zone: one value, or two on
// a date where a minute either way makes a difference.
function accepted_phases(now) {
  const date = now.toPlainDate();
  const { phases, slack } = principal_phases(now.epochMilliseconds);
  return [...new Set([-1, -0.5, 0, 0.5, 1].map((part) => {
    // "The principal phase whose date is the current date, if there is one. Otherwise, the phase after the most recent of
    // the principal phases" (#moon-phase-feature).
    const { at, phase } = phases.findLast((p) => compare_dates(local_date(p.at + part * slack, now.timeZoneId), date) <= 0);
    return PHASES[2 * phase + (local_date(at + part * slack, now.timeZoneId).equals(date) ? 0 : 1)];
  }))];
}

// Time zones by the latitude of their own entry in the Time Zone Database's zone.tab or, for the links it has no entry
// for, of the entry of the zone they link to. Four links aren't here, because the database links them to a zone in the
// other hemisphere from the place they are named for: Africa/Asmera, Pacific/Ponape, Pacific/Truk, and Pacific/Yap. See
// the ambiguities in REQUIREMENTS.md.
const zones = (areas) => new Set(Object.entries(areas).flatMap(([area, text]) =>
  text.split(/\s+/).map((name) => (area ? `${area}/${name}` : name))));
const SOUTHERN_ZONES = zones({
    Africa: `Blantyre Brazzaville Bujumbura Dar_es_Salaam Gaborone Harare Johannesburg Kigali Kinshasa Luanda
      Lubumbashi Lusaka Maputo Maseru Mbabane Nairobi Windhoek`,
    America: `Araguaina Argentina/Buenos_Aires Argentina/Catamarca Argentina/ComodRivadavia Argentina/Cordoba
      Argentina/Jujuy Argentina/La_Rioja Argentina/Mendoza Argentina/Rio_Gallegos Argentina/Salta
      Argentina/San_Juan Argentina/San_Luis Argentina/Tucuman Argentina/Ushuaia Asuncion Bahia Belem
      Buenos_Aires Campo_Grande Catamarca Cordoba Coyhaique Cuiaba Eirunepe Fortaleza Guayaquil Jujuy La_Paz
      Lima Maceio Manaus Mendoza Montevideo Noronha Porto_Acre Porto_Velho Punta_Arenas Recife Rio_Branco
      Rosario Santarem Santiago Sao_Paulo`,
    Antarctica: `Casey Davis DumontDUrville Macquarie Mawson McMurdo Palmer Rothera South_Pole Syowa Troll Vostok`,
    Asia: `Dili Jakarta Jayapura Makassar Pontianak Ujung_Pandang`,
    Atlantic: `South_Georgia St_Helena Stanley`,
    Australia: `ACT Adelaide Brisbane Broken_Hill Canberra Currie Darwin Eucla Hobart LHI Lindeman Lord_Howe Melbourne NSW
      North Perth Queensland South Sydney Tasmania Victoria West Yancowinna`,
    Brazil: `Acre DeNoronha East West`,
    Chile: `Continental EasterIsland`,
    Indian: `Antananarivo Chagos Christmas Cocos Comoro Kerguelen Mahe Mauritius Mayotte Reunion`,
    '': `NZ NZ-CHAT`,
    Pacific: `Apia Auckland Bougainville Chatham Easter Efate Enderbury Fakaofo Fiji Funafuti Galapagos Gambier
      Guadalcanal Kanton Marquesas Nauru Niue Norfolk Noumea Pago_Pago Pitcairn Port_Moresby Rarotonga Samoa
      Tahiti Tongatapu Wallis`,
    US: `Samoa`,
});
const NORTHERN_ZONES = zones({
    Africa: `Abidjan Accra Addis_Ababa Algiers Asmara Bamako Bangui Banjul Bissau Cairo Casablanca Ceuta Conakry Dakar
      Djibouti Douala El_Aaiun Freetown Juba Kampala Khartoum Lagos Libreville Lome Malabo Mogadishu Monrovia
      Ndjamena Niamey Nouakchott Ouagadougou Porto-Novo Sao_Tome Timbuktu Tripoli Tunis`,
    America: `Adak Anchorage Anguilla Antigua Aruba Atikokan Atka Bahia_Banderas Barbados Belize Blanc-Sablon Boa_Vista
      Bogota Boise Cambridge_Bay Cancun Caracas Cayenne Cayman Chicago Chihuahua Ciudad_Juarez Coral_Harbour
      Costa_Rica Creston Curacao Danmarkshavn Dawson Dawson_Creek Denver Detroit Dominica Edmonton El_Salvador
      Ensenada Fort_Nelson Fort_Wayne Glace_Bay Godthab Goose_Bay Grand_Turk Grenada Guadeloupe Guatemala Guyana
      Halifax Havana Hermosillo Indiana/Indianapolis Indiana/Knox Indiana/Marengo Indiana/Petersburg
      Indiana/Tell_City Indiana/Vevay Indiana/Vincennes Indiana/Winamac Indianapolis Inuvik Iqaluit Jamaica
      Juneau Kentucky/Louisville Kentucky/Monticello Knox_IN Kralendijk Los_Angeles Louisville Lower_Princes
      Managua Marigot Martinique Matamoros Mazatlan Menominee Merida Metlakatla Mexico_City Miquelon Moncton
      Monterrey Montreal Montserrat Nassau New_York Nipigon Nome North_Dakota/Beulah North_Dakota/Center
      North_Dakota/New_Salem Nuuk Ojinaga Panama Pangnirtung Paramaribo Phoenix Port-au-Prince Port_of_Spain
      Puerto_Rico Rainy_River Rankin_Inlet Regina Resolute Santa_Isabel Santo_Domingo Scoresbysund Shiprock
      Sitka St_Barthelemy St_Johns St_Kitts St_Lucia St_Thomas St_Vincent Swift_Current Tegucigalpa Thule
      Thunder_Bay Tijuana Toronto Tortola Vancouver Virgin Whitehorse Winnipeg Yakutat Yellowknife`,
    Arctic: `Longyearbyen`,
    Asia: `Aden Almaty Amman Anadyr Aqtau Aqtobe Ashgabat Ashkhabad Atyrau Baghdad Bahrain Baku Bangkok Barnaul
      Beirut Bishkek Brunei Calcutta Chita Choibalsan Chongqing Chungking Colombo Dacca Damascus Dhaka Dubai
      Dushanbe Famagusta Gaza Harbin Hebron Ho_Chi_Minh Hong_Kong Hovd Irkutsk Istanbul Jerusalem Kabul
      Kamchatka Karachi Kashgar Kathmandu Katmandu Khandyga Kolkata Krasnoyarsk Kuala_Lumpur Kuching Kuwait
      Macao Macau Magadan Manila Muscat Nicosia Novokuznetsk Novosibirsk Omsk Oral Phnom_Penh Pyongyang Qatar
      Qostanay Qyzylorda Rangoon Riyadh Saigon Sakhalin Samarkand Seoul Shanghai Singapore Srednekolymsk Taipei
      Tashkent Tbilisi Tehran Tel_Aviv Thimbu Thimphu Tokyo Tomsk Ulaanbaatar Ulan_Bator Urumqi Ust-Nera
      Vientiane Vladivostok Yakutsk Yangon Yekaterinburg Yerevan`,
    Atlantic: `Azores Bermuda Canary Cape_Verde Faeroe Faroe Jan_Mayen Madeira Reykjavik`,
    '': `CET Cuba EET EST Egypt Eire GB GB-Eire HST Hongkong Iceland Iran Israel Jamaica Japan Kwajalein Libya MET
      MST Navajo PRC Poland Portugal ROC ROK Singapore Turkey W-SU WET`,
    Canada: `Atlantic Central Eastern Mountain Newfoundland Pacific Saskatchewan Yukon`,
    Europe: `Amsterdam Andorra Astrakhan Athens Belfast Belgrade Berlin Bratislava Brussels Bucharest Budapest Busingen
      Chisinau Copenhagen Dublin Gibraltar Guernsey Helsinki Isle_of_Man Istanbul Jersey Kaliningrad Kiev Kirov
      Kyiv Lisbon Ljubljana London Luxembourg Madrid Malta Mariehamn Minsk Monaco Moscow Nicosia Oslo Paris
      Podgorica Prague Riga Rome Samara San_Marino Sarajevo Saratov Simferopol Skopje Sofia Stockholm Tallinn
      Tirane Tiraspol Ulyanovsk Uzhgorod Vaduz Vatican Vienna Vilnius Volgograd Warsaw Zagreb Zaporozhye Zurich`,
    Indian: `Maldives`,
    Mexico: `BajaNorte BajaSur General`,
    Pacific: `Chuuk Guam Honolulu Johnston Kiritimati Kosrae Kwajalein Majuro Midway Palau Pohnpei Saipan Tarawa Wake`,
    US: `Alaska Aleutian Arizona Central East-Indiana Eastern Hawaii Indiana-Starke Michigan Mountain Pacific`,
});
// "Offset time zones and zones with no location, such as "UTC", are northern" (#season-feature).
const NO_LOCATION = /^[+-]\d|^Etc\/|^(CST6CDT|EST5EDT|Factory|GMT|GMT-0|GMT0|GMT\+0|Greenwich|MST7MDT|PST8PDT|UCT|UTC|Universal|Zulu)$/;

// The hemispheres that a time zone may be in: one, or both for a zone that isn't in the lists.
function accepted_hemispheres(zone) {
  if (SOUTHERN_ZONES.has(zone)) return ['southern'];
  if (NORTHERN_ZONES.has(zone) || NO_LOCATION.test(zone)) return ['northern'];
  return ['northern', 'southern'];
}

// The values that season may have on the date of a Temporal.ZonedDateTime, in its time zone.
function accepted_seasons(now) {
  const date = now.toPlainDate();
  const { edges, slack } = equinoxes_and_solstices(date.year);
  const seasons = new Set();
  for (const hemisphere of accepted_hemispheres(now.timeZoneId)) {
    // The table in #season-feature: the season that starts at each equinox and solstice, and before the March equinox.
    const [start, ...names] = hemisphere === 'southern' ? ['summer', 'autumn', 'winter', 'spring', 'summer']
      : ['winter', 'spring', 'summer', 'autumn', 'winter'];
    for (const part of [-1, 0, 1]) {
      const last = edges.findLastIndex((at) => compare_dates(local_date(at + part * slack, now.timeZoneId), date) <= 0);
      seasons.add(names[last] ?? start);
    }
  }
  return [...seasons];
}
