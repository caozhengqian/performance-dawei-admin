# wrk 压测结果 (testAliyun)

- 命令: `wrk -t4 -c10000 -d10s http://106.15.154.143/`
- 共 10 次

## 第 1 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   884.36ms  716.83ms   1.96s    49.75%
    Req/Sec    42.94     65.53   424.00     91.04%
  704 requests in 10.03s, 1.95MB read
  Socket errors: connect 0, read 169, write 0, timeout 300
Requests/sec:     70.19
Transfer/sec:    199.21KB
```

## 第 2 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   425.86ms  520.85ms   1.90s    83.36%
    Req/Sec    48.27     80.33   460.00     91.67%
  676 requests in 10.10s, 1.76MB read
  Socket errors: connect 0, read 17, write 0, timeout 111
Requests/sec:     66.95
Transfer/sec:    178.48KB
```

## 第 3 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   792.26ms  608.67ms   2.00s    54.33%
    Req/Sec    41.65     54.98   380.00     90.58%
  905 requests in 10.07s, 2.35MB read
  Socket errors: connect 0, read 35, write 0, timeout 362
Requests/sec:     89.90
Transfer/sec:    238.99KB
```

## 第 4 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   802.41ms  614.40ms   1.99s    56.04%
    Req/Sec    29.10     26.38   161.00     82.59%
  722 requests in 10.05s, 1.85MB read
  Socket errors: connect 0, read 40, write 0, timeout 176
Requests/sec:     71.88
Transfer/sec:    189.02KB
```

## 第 5 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   610.17ms  585.44ms   1.99s    65.95%
    Req/Sec    34.32     50.03   303.00     90.98%
  583 requests in 10.10s, 1.57MB read
  Socket errors: connect 0, read 62, write 0, timeout 166
Requests/sec:     57.70
Transfer/sec:    159.32KB
```

## 第 6 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   668.12ms  569.75ms   2.00s    59.87%
    Req/Sec    31.21     34.49   360.00     90.95%
  880 requests in 10.09s, 2.31MB read
  Socket errors: connect 0, read 58, write 0, timeout 252
Requests/sec:     87.22
Transfer/sec:    234.20KB
```

## 第 7 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   736.84ms  525.93ms   1.99s    64.66%
    Req/Sec    27.67     35.18   262.00     91.81%
  632 requests in 10.09s, 1.63MB read
  Socket errors: connect 0, read 35, write 0, timeout 151
Requests/sec:     62.65
Transfer/sec:    165.64KB
```

## 第 8 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   606.96ms  535.42ms   1.92s    66.67%
    Req/Sec    28.29     42.87   343.00     94.78%
  429 requests in 10.07s, 1.27MB read
  Socket errors: connect 0, read 74, write 0, timeout 96
Requests/sec:     42.60
Transfer/sec:    129.12KB
```

## 第 9 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   704.86ms  585.80ms   2.00s    58.71%
    Req/Sec    34.18     31.95   180.00     83.59%
  866 requests in 10.10s, 2.23MB read
  Socket errors: connect 0, read 4, write 0, timeout 200
Requests/sec:     85.74
Transfer/sec:    226.31KB
```

## 第 10 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   718.28ms  572.37ms   2.00s    53.76%
    Req/Sec    42.75     70.18   616.00     93.41%
  894 requests in 10.10s, 2.27MB read
  Socket errors: connect 0, read 18, write 0, timeout 122
Requests/sec:     88.54
Transfer/sec:    230.14KB
```



---

# wrk 压测结果 (testWeb)

- 命令: `wrk -t4 -c10000 -d10s https://www.react19.bond/`
- 共 10 次

## 第 1 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   771.07ms  586.24ms   1.98s    53.63%
    Req/Sec    17.90     16.73    82.00     77.78%
  309 requests in 10.10s, 774.31KB read
  Socket errors: connect 319, read 26, write 0, timeout 61
Requests/sec:     30.60
Transfer/sec:     76.67KB
```

## 第 2 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   320.52ms  401.20ms   1.74s    82.91%
    Req/Sec    17.56     18.57    67.00     77.78%
  124 requests in 10.07s, 310.73KB read
  Socket errors: connect 5, read 0, write 0, timeout 7
Requests/sec:     12.31
Transfer/sec:     30.86KB
```

## 第 3 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   409.91ms  532.61ms   1.99s    87.21%
    Req/Sec    17.64     20.02   100.00     84.00%
  253 requests in 10.07s, 633.98KB read
  Socket errors: connect 143, read 8, write 0, timeout 34
Requests/sec:     25.12
Transfer/sec:     62.95KB
```

## 第 4 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   420.57ms  595.20ms   1.98s    84.13%
    Req/Sec    26.78     36.21   254.00     91.15%
  368 requests in 10.08s, 0.90MB read
  Socket errors: connect 466, read 0, write 0, timeout 53
Requests/sec:     36.51
Transfer/sec:     91.48KB
```

## 第 5 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   458.88ms  472.15ms   1.99s    87.06%
    Req/Sec    20.37     19.75   105.00     84.48%
  456 requests in 10.08s, 1.12MB read
  Socket errors: connect 25, read 28, write 0, timeout 85
Requests/sec:     45.23
Transfer/sec:    113.33KB
```

## 第 6 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   378.73ms  463.63ms   1.93s    83.41%
    Req/Sec    17.74     15.83    79.00     77.57%
  255 requests in 10.10s, 638.99KB read
  Socket errors: connect 771, read 86, write 0, timeout 44
Requests/sec:     25.25
Transfer/sec:     63.28KB
```

## 第 7 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   606.05ms  603.85ms   2.00s    81.70%
    Req/Sec    23.25     21.01   100.00     78.01%
  558 requests in 10.09s, 1.37MB read
  Socket errors: connect 0, read 0, write 0, timeout 88
Requests/sec:     55.31
Transfer/sec:    138.61KB
```

## 第 8 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   879.33ms  509.52ms   1.88s    67.86%
    Req/Sec     7.97      8.35    29.00     79.31%
  48 requests in 10.07s, 120.28KB read
  Socket errors: connect 334, read 2, write 0, timeout 20
Requests/sec:      4.77
Transfer/sec:     11.95KB
```

## 第 9 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   284.06ms  404.29ms   1.83s    89.80%
    Req/Sec    10.38     12.80    57.00     87.50%
  51 requests in 10.09s, 127.80KB read
  Socket errors: connect 291, read 0, write 0, timeout 2
Requests/sec:      5.05
Transfer/sec:     12.66KB
```

## 第 10 次
```
Running 10s test @ https://www.react19.bond/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   603.94ms  581.04ms   1.92s    78.20%
    Req/Sec    12.88     11.82    60.00     71.13%
  189 requests in 10.10s, 473.61KB read
  Socket errors: connect 14, read 4, write 0, timeout 56
Requests/sec:     18.72
Transfer/sec:     46.90KB
```


---

# wrk 压测结果 (testAliyun · http2)

- 命令: `wrk -t4 -c10000 -d10s http://106.15.154.143/`
- 共 10 次

## 第 1 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   560.86ms  523.00ms   1.99s    56.74%
    Req/Sec   185.07    232.71     1.72k    88.80%
  4763 requests in 10.08s, 1.75MB read
  Socket errors: connect 0, read 930, write 0, timeout 930
Requests/sec:    472.51
Transfer/sec:    177.65KB
```

## 第 2 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   412.40ms  445.85ms   1.99s    85.50%
    Req/Sec   207.86    233.86     1.67k    90.32%
  5922 requests in 10.08s, 2.17MB read
  Socket errors: connect 0, read 463, write 0, timeout 280
Requests/sec:    587.24
Transfer/sec:    220.79KB
```

## 第 3 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   398.27ms  469.54ms   2.00s    86.79%
    Req/Sec   201.55    241.19     2.10k    92.70%
  6518 requests in 10.08s, 2.39MB read
  Socket errors: connect 0, read 393, write 0, timeout 469
Requests/sec:    646.93
Transfer/sec:    243.23KB
```

## 第 4 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   411.17ms  517.42ms   2.00s    83.80%
    Req/Sec   222.79    306.99     2.17k    91.36%
  7329 requests in 10.05s, 2.69MB read
  Socket errors: connect 0, read 308, write 0, timeout 532
Requests/sec:    729.43
Transfer/sec:    274.25KB
```

## 第 5 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   314.72ms  496.12ms   1.97s    84.96%
    Req/Sec   191.05    297.38     2.05k    92.54%
  6577 requests in 10.11s, 2.41MB read
  Socket errors: connect 0, read 115, write 0, timeout 493
Requests/sec:    650.86
Transfer/sec:    244.71KB
```

## 第 6 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   387.41ms  514.76ms   1.99s    83.00%
    Req/Sec   203.06    277.31     2.52k    91.50%
  6209 requests in 10.09s, 2.28MB read
  Socket errors: connect 0, read 265, write 0, timeout 391
Requests/sec:    615.45
Transfer/sec:    231.39KB
```

## 第 7 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   467.46ms  514.05ms   2.00s    81.40%
    Req/Sec   191.52    278.26     2.76k    94.05%
  6553 requests in 10.09s, 2.41MB read
  Socket errors: connect 0, read 358, write 0, timeout 392
Requests/sec:    649.25
Transfer/sec:    244.10KB
```

## 第 8 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   310.90ms  456.89ms   2.00s    85.91%
    Req/Sec   197.33    271.11     2.34k    93.10%
  6456 requests in 10.09s, 2.37MB read
  Socket errors: connect 0, read 216, write 0, timeout 283
Requests/sec:    639.95
Transfer/sec:    240.61KB
```

## 第 9 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   407.09ms  527.99ms   2.00s    84.45%
    Req/Sec   199.22    253.34     1.93k    92.33%
  6280 requests in 10.07s, 2.31MB read
  Socket errors: connect 0, read 371, write 0, timeout 409
Requests/sec:    623.79
Transfer/sec:    234.53KB
```

## 第 10 次
```
Running 10s test @ http://106.15.154.143/
  4 threads and 10000 connections
  Thread Stats   Avg      Stdev     Max   +/- Stdev
    Latency   391.84ms  477.17ms   2.00s    81.74%
    Req/Sec   233.80    321.74     2.97k    91.91%
  7298 requests in 10.06s, 2.68MB read
  Socket errors: connect 0, read 130, write 0, timeout 239
Requests/sec:    725.32
Transfer/sec:    272.70KB
```

