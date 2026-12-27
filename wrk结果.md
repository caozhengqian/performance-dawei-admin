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

