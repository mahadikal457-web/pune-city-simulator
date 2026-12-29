# V18.4 ride checks

Chromium simulation using the normal 300-slot traffic pool, direct services and 0.05-second steps. Each auto used the same road endpoints as its bus comparison. All 20 rides reached the destination without using Skip. Timing includes boarding, queues and signals. Rendering was disabled during timing. Results describe game time and do not measure hardware performance. Route length and seconds are rounded separately. Speeds use the unrounded full route length divided by elapsed game time.

| From | To | Game metres | Bus seconds | Bus m/s | Auto seconds | Auto m/s |
|---|---|---:|---:|---:|---:|---:|
| Shaniwar Wada | Kasba Peth | 73 | 8 | 8.8 | 8 | 9.07 |
| FC Road | Shaniwar Wada | 250 | 31 | 8.11 | 20 | 12.58 |
| Pune Station | Kalyani Nagar | 432 | 35 | 12.35 | 36 | 12.16 |
| Camp | Camp Burger | 73 | 11 | 6.73 | 8 | 9.03 |
| Mandai | Swargate | 101 | 10 | 9.67 | 10 | 10.16 |
| Shaniwar Wada | Pune Station | 307 | 31 | 9.88 | 29 | 10.7 |
| Deccan | Camp | 415 | 38 | 10.83 | 39 | 10.76 |
| Pune Station | Airport | 866 | 91 | 9.5 | 76 | 11.38 |
| Vanaz | Deccan | 383 | 43 | 8.96 | 52 | 7.4 |
| Swargate | Phoenix Marketcity | 1068 | 106 | 10.12 | 105 | 10.19 |

No ride vehicle overlapped another registered vehicle at a sampled step. Traffic recovery still cleared blockers on some trips, with a maximum of nine removals on the Pune Station to Airport bus. Timing varies with traffic.
