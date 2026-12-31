import { LICENSED_SONGS6, MEGAMIX_SONGS, MEGAMIX_SONGS_2, MEGAMIX_SONGS_3, MEGAMIX_SONGS_4, UNLOCK_EVENTS6 } from './exg'

export const FLAGS7 = [
  'DEMOGAME_PLAY',
  'MATCHING_MODE',
  'MATCHING_MODE_FREE_IP',
  'LEVEL_LIMIT_EASING',
  'ACHIEVEMENT_ENABLE',
  'VOLFORCE_ENABLE',
  'AKANAME_ENABLE',
  'PAUSE_ONLINEUPDATE',
  'CONTINUATION',
  'TENKAICHI_MODE',
  'QC_MODE',
  'KAC_MODE',
  'DISABLE_MONITOR_ID_CHECK',
  'FAVORITE_APPEALCARD_MAX\t200',
  'FAVORITE_MUSIC_MAX\t200',
  'STANDARD_UNLOCK_ENABLE',
  'PLAYERJUDGEADJ_ENABLE',
  'MIXID_INPUT_ENABLE',
  'DISP_PASELI_BANNER',
  'CHARACTER_IGNORE_DISABLE\t122,123,131,139,140,143,149,160,162,163,164,167,170,174,175,179,183',
  'STAMP_IGNORE_DISABLE\t273~312,773~820,993~1032,1245~1284,1469~1508,1585~1632,1633~1672,1737~1776,1777~1816,1897~1936,1937~1976,2177~2216,2257~2296',
  'SUBBG_IGNORE_DISABLE\t166~185,281~346,369~381,419~438,464~482,515~552,595~616,660~673,714~727,728~741,782~795,843~861',
  'NAMEPLATE_BADGE_IGNORE_DISABLE\t141~143,148~149,152~153,156~157,160~161,164~165,176~177',
  'BEGINNER_MUSIC_FOLDER\t56,78,80,86,87,91,111,128,134,275,278,180,697,770,769,779,842,948,940,1057,1056,1096,932,1136,1469,1480',
  'BEGINNER_MUSIC_FOLDER\t1471,1758,1753,1739,1867,1866,1860,1857,1903,1904,1859,1863,1856,1864,1865,1916,1917,1914,1915,1918,1960',
  'BEGINNER_MUSIC_FOLDER\t1961,1962,2029,2028,2030,2031,2035,2036,1905,1882,2058,2073,2070,2069,2074,2075,2067,2068,2066,2165,2166',
  'BEGINNER_MUSIC_FOLDER\t2174,2175,2193,2195,2196,2213,2216,2214,2215,2205,2206,2224,2229,2228,2230,2241,2244,2243,2242,2245,2240',
  'BEGINNER_MUSIC_FOLDER\t2251,2252,2220,2221,2289,2288,2291,2287,2290,2343,2344,2348,2353,2352,2345,2234,2351,2350,2209,2354,2388',
  'BEGINNER_MUSIC_FOLDER\t2389,2390,2391,2405,2404',
  'SKILL_ANALYZER_ABLE',
  'BLASTER_ABLE',
  'PREMIUM_TIME_ENABLE',
  'MEGAMIX_ENABLE',
  'ARENA_ENABLE',
  'ARENA_LOCAL_TO_ONLINE_ENABLE',
  'ARENA_ALTER_MODE_WINDOW_ENABLE',
  'ARENA_PASS_MATCH_WINDOW_ENABLE',
  'ARENA_VOTE_MODE_ENABLE',
  'ARENA_LOCAL_ULTIMATE_MATCH_ALWAYS',
  'ULTIMATE_MATCH_PLAYABLE_ALWAYS',
  'MEGAMIX_BATTLE_MATCH_ENABLE',
  'DISABLED_MUSIC_IN_ARENA_ONLINE',
  'SINGLE_BATTLE_ENABLE',
  'CREW_SELECT_ABLE',
  'VALGENE_ENABLE',
  'PLAYER_RADAR_ENABLE',
  'S_PUC_EFFECT_ENABLE',
  'FAVORITE_CREW_ENABLE',
  'OVER_POWER_ENABLE',
  'APIPAGENE_ENABLE',
  'MUSIC_LEVEL_AVERAGE_SCORE_ENABLE',
  'CLOUD_LINK_ENABLE',
  'ADVANCED_INPUT_CHECK_TEST_MENU_ENABLE'
]

export const DEMOLOOP_INFORMATION = {
  "20261221": [
    { start: 20261221, str: 'info/261221_demo_paseli_campaign.png' },
    { start: 20261224, str: 'info/261224_info_generator.png info/demo_info_frame.png' },
    { start: 20261224, str: 'info/261224_info_xtribute.png info/demo_info_frame.png' },
    { start: 20261228, str: 'info/261228_info_jubeat.png info/demo_info_frame.png' }
  ]
}

export const BLASTER_GATE7 = [
  [
    // bpls3
    212923, 213023, 213323, 213423, 213223, 213523, 213723, 213623, 213923, 213823, 
    214023, 214123, 214223, 214323, 214623, 214523, 214423, 214723, 213123, 214823,
    214923, 212423, 212323, 216123, 216023, 212223, 212623, 215023, 212823, 215123,
    212123, 215223, 212723, 212523
  ],
  [
    // bpls2
    194323, 195223, 194823, 195123, 195623, 194923, 194623, 195823, 195523, 195723, 
    194723, 195323, 195023, 194423, 194523, 195423, 194223, 193923, 194023, 194123, 
    192123, 192223, 192623, 193823, 192023, 192523, 192323, 191923, 192423
  ],
  [
    // xcd
    13208, 63208, 8808, 33208, 87108, 808, 6408, 11108, 71108, 63308, 87208, 3708,
    38108, 34208, 23908, 32308, 13108, 61208, 61008, 41808, 18308, 46608, 78908, 
    79008, 78708, 78608, 77908, 68708, 51008, 47508, 38908, 39008, 8508, 78808, 22508, 
    28108, 83608, 16508, 84208, 34808, 28908, 24108, 63408, 6108, 63508, 

    // xcd tama
    77408, 4408, 45008, 65008, 65308, 65708, 64208, 18208, 67508
  ],
  [
    // hexa
    158523, 158623, 158723, 158123, 158223, 158323, 158023,
    158923, 159423, 159223, 159023, 159323, 159123, 158823, 158423,
    166523, 166623, 166223, 166123, 166323, 166423, 166023, 
    177623, 177423, 177523, 176823, 176923, 177023, 176623, 
    177923, 177823, 177723, 177223, 177323, 177123, 176723,
    190023, 189723, 189623, 189523, 189123, 189323, 188923,
    189823, 189923, 190123, 189223, 189023, 189423, 188823,
    204423, 205023, 204723, 204623, 203923, 204023, 203723, 
    204323, 204923, 204823, 204523, 204123, 204223, 203823,
    207923, 208023, 208123, 208223, 208323, 208423, 208523,
    209223, 209023, 208923, 209123, 208623, 208823, 208723,
    225723, 225823, 225923, 225423, 225523, 225623, 225323
  ],
  [
    // bpls5
    231423, 231523, 231623, 231723, 231823, 231923, 232023, 232123, 232223, 232323, 232423, 232523, 232623, 232723
  ],
  [
    // tamaadv
    215623, 215323, 215523, 215923, 215423, 215723, 215823, 218623, 218323, 218523, 211223, 209823, 211723, 210923,
    210023, 210723, 211523, 209423, 209723, 210623, 211623, 210823, 211023, 211323, 220423, 220023, 220323, 220223,
    220123, 219823
  ],
  [
    // puct
    196923, 197723, 197623, 197123, 197523, 197323, 197423, 197023, 197223
  ],
  [
    // bpls6
    243423, 243523, 243623, 243723
  ],
  [    
    // bpls6 upcoming
    243823
  ]
]

export const LICENSED_SONGS7 = LICENSED_SONGS6.concat([
  2348, 2344, 2343, 2352, 2353, 2345, 2234, 2354, 2350, 2351, 2209, 2376, 2377,
  2384, 2385, 2386, 2388, 2389, 2390, 2391, 2392, 2333, 2334, 2335, 2336, 2337,
  2405, 2404, 2432
])

export const UNLOCK_EVENTS7 = {
  refillStamps: {},
  gitadorastamp: UNLOCK_EVENTS6['gitadorastamp'],
  vgate1: UNLOCK_EVENTS6['vgate1'],
  vgate2: UNLOCK_EVENTS6['vgate2'],
  vgate3: {
    info: {
      id: 109,
      setid: 3
    }
  },
  bluediamond: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]1/8~2/11の間、ポルテを遊ぶとスタンプを獲得できます',
      stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/8～2/11',
      data: [
        {
          stmpid: 64,
          stps: 30,
          stprwrd: '5:e:217001 10:e:217002 15:e:217004 20:b:500 25:p:1000 30:e:217016'
        }
      ]
    }
  },
  mikustamp: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/5～3/15',
      stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/5～3/15',
      data: [
        {
          stmpid: 68,
          stps: 15,
          stprwrd: '1:r:141 3:b:390 5:r:142 7:b:3900 10:a:6503 12:r:143 15:n:40302 req:genre:8 imgbg:bg_stamp_miku'
        }
      ]
    }
  },
  hololive7: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/19～3/22',
      stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/19～3/22',
      data: [
        {
          stmpid: 73,
          stps: 15,
          stprwrd: '1:a:5541[p:1000] 2:r:148 4:n:40245[p:1000] 6:r:149 8:n:40246[p:1000] 10:r:150 12:n:40247[p:1000] 15:r:151 req:musicid:2069,2070,2071,2072,2073 imgbg:bg_stamp_fubuki'
        },
        {
          stmpid: 74,
          stps: 15,
          stprwrd: '1:a:5542[p:1000] 2:r:152 4:n:40248[p:1000] 6:r:153 8:n:40249[p:1000] 10:r:154 12:n:40250[p:1000] 15:r:155 req:musicid:2165,2166,2167 imgbg:bg_stamp_okayu'
        },
        {
          stmpid: 75,
          stps: 15,
          stprwrd: '1:a:5543[p:1000] 2:r:156 4:n:40251[p:1000] 6:r:157 8:n:40252[p:1000] 10:r:158 12:n:40253[p:1000] 15:r:159 req:musicid:2172,2173,2174,2175 imgbg:bg_stamp_watame'
        },
        {
          stmpid: 76,
          stps: 15,
          stprwrd: '1:a:5544[p:1000] 2:r:160 4:n:40254[p:1000] 6:r:161 8:n:40255[p:1000] 10:r:162 12:n:40256[p:1000] 15:r:163 req:musicid:1753,1754,1755,1756,1757,1758,2071,2194,2195,2196,2197 imgbg:bg_stamp_marine'
        },
        {
          stmpid: 77,
          stps: 15,
          stprwrd: '1:a:5545[p:1000] 2:r:164 4:n:40257[p:1000] 6:r:165 8:n:40258[p:1000] 10:r:166 12:n:40259[p:1000] 15:r:167 req:musicid:1755,2205,2206,2207,2208 imgbg:bg_stamp_pekora'
        }
      ]
    }
  },  
  whiteday2026: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/12～3/23',
      stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/12～3/23',
      data: [
        {
          stmpid: 82,
          stps: 3,
          stprwrd: '1:a:6505 2:a:6506 3:a:6507 imgbg:bg_stamp_whiteday'
        }
      ]
    }
  },
  bpls5stamp: {
    type: 'select',
    info: {
      id: 7,
      textstampval: -1,
      stmpSlHd: '[sz:22][c:FFA6AA]BEMANI PRO LEAGUE -SEASON 5- スペシャルスタンプ!!',
      stmpSlFt: '[sz:23]{TextStamp}[br:5]{TextTerm} 2026/03/26～2026/05/10',
      stmpHd: '[sz:22][c:DAC491]BEMANI PRO LEAGUE -SEASON 5- スペシャルスタンプ!!',
      stmpFt: '[sz:22]ボルテを遊んでスタンプをゲット！',
      stmpUi: 'bg_stamp_bpls5',
      sheet: '83#sheet_track_2383#e#2383,84#sheet_track_2369#e#2369,85#sheet_track_2366#e#2366,86#sheet_track_2363#e#2363,87#sheet_track_2365#e#2365,88#sheet_track_2368#e#2368,89#sheet_track_2364#e#2364,90#sheet_track_2367#e#2367,91#sheet_track_2331#e#2331,92#sheet_track_2328#e#2328,93#sheet_track_2329#e#2329,94#sheet_track_2330#e#2330',
      data: [
        {
          stmpid: 83,
          stps: 10,
          stprwrd: '10:e:238323'
        },
        {
          stmpid: 84,
          stps: 10,
          stprwrd: '10:e:236923'
        },
        {
          stmpid: 85,
          stps: 10,
          stprwrd: '10:e:236623'
        },
        {
          stmpid: 86,
          stps: 10,
          stprwrd: '10:e:236323'
        },
        {
          stmpid: 87,
          stps: 10,
          stprwrd: '10:e:236523'
        },
        {
          stmpid: 88,
          stps: 10,
          stprwrd: '10:e:236823'
        },
        {
          stmpid: 89,
          stps: 10,
          stprwrd: '10:e:236423'
        },
        {
          stmpid: 90,
          stps: 10,
          stprwrd: '10:e:236723'
        },
        {
          stmpid: 91,
          stps: 15,
          stprwrd: '0:r:x83 0:r:x84 0:r:x85 0:r:x86 0:r:x87 0:r:x88 0:r:x89 0:r:x90 15:e:233123'
        },
        {
          stmpid: 92,
          stps: 15,
          stprwrd: '0:r:x83 0:r:x84 0:r:x85 0:r:x86 0:r:x87 0:r:x88 0:r:x89 0:r:x90 15:e:232823'
        },
        {
          stmpid: 93,
          stps: 15,
          stprwrd: '0:r:x83 0:r:x84 0:r:x85 0:r:x86 0:r:x87 0:r:x88 0:r:x89 0:r:x90 15:e:232923'
        },
        {
          stmpid: 94,
          stps: 30,
          stprwrd: '0:r:x91 0:r:x92 0:r:x93 30:e:233023'
        }
      ]
    }
  },
  shiranuiflare: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/23～5/31',
      stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/23～5/31',
      data: [
        {
          stmpid: 99,
          stps: 15,
          stprwrd: '1:a:6508 2:r:176 4:n:40303 6:r:177 8:n:40304 10:r:178 12:n:40304 15:r:179 req:musicid:1757,2388,2389,2390,2391 imgbg:bg_stamp_flare'
        }
      ]
    }
  },
  qmastamp: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '[sz:22]SPECIAL STAMP BONUS',
      stmpFtJ: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/16～8/16',
      stmpHd: '[sz:22]SPECIAL STAMP BONUS',
      stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/16～8/16',
      data: [
        {
          stmpid: 114,
          stps: 30,
          stprwrd: '1:r:196 5:b:912 10:r:197 15:b:912 20:r:198 25:b:912 30:r:199 imgbg:bg_stamp_qma boost:quiz:1'
        }
      ]
    }
  },
  voltenizer26stamp: {
    type: 'select',
    info: {
      id: 8,
      textstampval: -1,
      stmpSlHd: '[sz:22][c:383022]THE VOLTENIZER2026 SPECIAL STAMP',
      stmpSlFt: '',
      stmpHd: '[sz:22][c:383022]THE VOLTENIZER 2026 SPECIAL STAMP',
      stmpFt: '[sz:22]YOU CAN GET STAMPS BY PLAYING SDVX!',
      stmpUi: 'bg_stamp_vn2026,stamp_sel_vn2026,fuda_stamp_vn2026',
      sheet: '120#sheet_track_2410#e#2410,121#sheet_track_2411#e#2411,122#sheet_track_2412#e#2412,123#sheet_track_2407#e#2407,124#sheet_track_2408#e#2408,125#sheet_track_2409#e#2409,126#sheet_track_2406#e#2406',
      data: [
        {
          stmpid: 120,
          stps: 10,
          stprwrd: '10:e:241023 layer:stamp_every_5_vn2026'
        },
        {
          stmpid: 121,
          stps: 10,
          stprwrd: '10:e:241123 layer:stamp_every_5_vn2026'
        },
        {
          stmpid: 122,
          stps: 10,
          stprwrd: '10:e:241223 layer:stamp_every_5_vn2026'
        },
        {
          stmpid: 123,
          stps: 15,
          stprwrd: '0:r:x120 0:r:x121 0:r:x122 15:e:240723 layer:stamp_every_4_vn2026'
        },
        {
          stmpid: 124,
          stps: 15,
          stprwrd: '0:r:x120 0:r:x121 0:r:x122 15:e:240823 layer:stamp_every_4_vn2026'
        },
        {
          stmpid: 125,
          stps: 15,
          stprwrd: '0:r:x120 0:r:x121 0:r:x122 15:e:240923 layer:stamp_every_4_vn2026'
        },
        {
          stmpid: 126,
          stps: 30,
          stprwrd: '0:r:x123 0:r:x124 0:r:x125 30:e:240623 layer:stamp_every_1_vn2026'
        }
      ]
    }
  },
  nblweeklystamp: {
    type: 'main',
    info: {
      id: 0,
      stmpHdJ: '',
      stmpFtJ: '',
      stmpHd: '',
      stmpFt: '',
      data: [
        {
          stmpid: 61,
          stps: 10030,
          version: 20251224,
          start: 20251224,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]12/24~12/31の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 12/24～12/31',
          stprwrd: '1:p:1000 5:b:500 10:r:137 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 62,
          stps: 10030,
          version: 20251224,
          start: 20260101,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/1~1/7の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/1～1/7',
          stprwrd: '0:r:x61 1:p:1000 5:b:500 10:r:138 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 63,
          stps: 10030,
          version: 20251224,
          start: 20260108,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/8~1/14の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/8～1/14',
          stprwrd: '0:r:x62 1:p:1000 5:b:500 10:p:5000 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 65,
          stps: 10030,
          version: 20260113,
          start: 20260115,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/5~1/21の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/15～1/21',
          stprwrd: '0:r:x63 1:p:1000 5:b:500 10:r:139 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 66,
          stps: 10030,
          version: 20260113,
          start: 20260122,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/22~1/28の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/22～1/28',
          stprwrd: '0:r:x65 1:p:1000 5:b:500 10:r:140 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 67,
          stps: 10030,
          version: 20260113,
          start: 20260129,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/29~2/4の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/29～2/4',
          stprwrd: '0:r:x66 1:p:1000 5:b:500 10:p:5000 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 69,
          stps: 10030,
          version: 20260203,
          start: 20260205,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/5~1/21の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/5～2/8',
          stprwrd: '0:r:x67 1:p:1000 5:b:500 10:r:144 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 70,
          stps: 10030,
          version: 20260203,
          start: 20260209,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/22~1/28の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/9～2/15',
          stprwrd: '0:r:x69 1:p:1000 5:b:500 10:r:145 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 71,
          stps: 10030,
          version: 20260203,
          start: 20260216,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/29~2/4の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/16～2/22',
          stprwrd: '0:r:x70 1:p:1000 5:b:500 10:r:146 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 72,
          stps: 10030,
          version: 20260203,
          start: 20260223,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/29~2/4の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 2/23～3/1',
          stprwrd: '0:r:x71 1:p:1000 5:b:500 10:r:147 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 78,
          stps: 10030,
          version: 20260217,
          start: 20260302,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]3/2~3/8の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/2～3/8',
          stprwrd: '0:r:x72 1:p:1000 5:b:500 10:r:168 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 79,
          stps: 10030,
          version: 20260217,
          start: 20260309,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]3/9~3/15の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/9～3/15',
          stprwrd: '0:r:x78 1:p:1000 5:b:500 10:r:169 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 80,
          stps: 10030,
          version: 20260217,
          start: 20260316,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]3/16~3/22の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/16～3/22',
          stprwrd: '0:r:x79 1:p:1000 5:b:500 10:r:170 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 81,
          stps: 10030,
          version: 20260217,
          start: 20260323,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]3/23~3/29の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/23～3/29',
          stprwrd: '0:r:x80 1:p:1000 5:b:500 10:r:171 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 95,
          stps: 10030,
          version: 20260324,
          start: 20260330,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]3/30~4/5の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 3/30～4/5',
          stprwrd: '0:r:x81 1:p:1000 5:b:500 10:r:172 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 96,
          stps: 10030,
          version: 20260324,
          start: 20260406,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]4/6~4/12の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/6～4/12',
          stprwrd: '0:r:x95 1:p:1000 5:b:500 10:r:173 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 97,
          stps: 10030,
          version: 20260324,
          start: 20260413,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]4/13~4/19の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/13～4/19',
          stprwrd: '0:r:x96 1:p:1000 5:b:500 10:r:174 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 98,
          stps: 10030,
          version: 20260324,
          start: 20260420,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]4/20~4/26の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/20～4/26',
          stprwrd: '0:r:x97 1:p:1000 5:b:500 10:r:175 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 100,
          stps: 10030,
          version: 20260421,
          start: 20260427,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]4/27~5/3の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 4/27～5/3',
          stprwrd: '0:r:x98 1:p:1000 5:b:500 10:r:180 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 101,
          stps: 10030,
          version: 20260421,
          start: 20260504,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]5/4~5/10の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 5/4～5/10',
          stprwrd: '0:r:x100 1:p:1000 5:b:500 10:r:181 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 102,
          stps: 10030,
          version: 20260421,
          start: 20260511,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]5/11~5/17の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 5/11～5/17',
          stprwrd: '0:r:x101 1:p:1000 5:b:500 10:r:182 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 103,
          stps: 10030,
          version: 20260421,
          start: 20260518,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]5/18~5/24の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 5/18～5/24',
          stprwrd: '0:r:x102 1:p:1000 5:b:500 10:r:183 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 104,
          stps: 10030,
          version: 20260421,
          start: 20260525,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]5/25~5/31の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 5/25～5/31',
          stprwrd: '0:r:x103 1:p:1000 5:b:500 10:r:184 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 105,
          stps: 10030,
          version: 20260512,
          start: 20260601,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]6/1~6/7の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 6/1～6/7',
          stprwrd: '0:r:x104 1:p:1000 5:b:500 10:r:185 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 106,
          stps: 10030,
          version: 20260512,
          start: 20260608,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]6/8~6/14の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 6/8～6/14',
          stprwrd: '0:r:x105 1:p:1000 5:b:500 10:r:186 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 107,
          stps: 10030,
          version: 20260512,
          start: 20260615,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]6/15~6/21の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 6/15～6/21',
          stprwrd: '0:r:x106 1:p:1000 5:b:500 10:r:187 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 108,
          stps: 10030,
          version: 20260512,
          start: 20260622,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]6/22~6/28の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 6/22～6/28',
          stprwrd: '0:r:x107 1:p:1000 5:b:500 10:r:188 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 109,
          stps: 10030,
          version: 20260615,
          start: 20260629,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]6/29~7/5の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 6/29～7/5',
          stprwrd: '0:r:x108 1:p:1000 5:b:500 10:d:27 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 110,
          stps: 10030,
          version: 20260615,
          start: 20260706,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]7/6~7/12の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/6～7/12',
          stprwrd: '0:r:x109 1:p:1000 5:b:500 10:r:189 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 111,
          stps: 10030,
          version: 20260615,
          start: 20260713,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]7/13~7/19の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/13～7/19',
          stprwrd: '0:r:x110 1:p:1000 5:b:500 10:r:190 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 112,
          stps: 10030,
          version: 20260615,
          start: 20260720,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]7/20~7/26の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/20～7/26',
          stprwrd: '0:r:x111 1:p:1000 5:b:500 10:d:28 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 113,
          stps: 10030,
          version: 20260615,
          start: 20260727,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]7/27~8/2の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 7/27～8/2',
          stprwrd: '0:r:x112 1:p:1000 5:b:500 10:r:191 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 115,
          stps: 10030,
          version: 20260714,
          start: 20260803,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]8/3~8/9の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 8/3～8/9',
          stprwrd: '0:r:x113 1:p:1000 5:b:500 10:r:192 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 116,
          stps: 10030,
          version: 20260714,
          start: 20260810,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]8/10~8/16の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 8/10～8/16',
          stprwrd: '0:r:x115 1:p:1000 5:b:500 10:d:29 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 117,
          stps: 10030,
          version: 20260714,
          start: 20260817,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]8/17~8/23の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 8/17～8/23',
          stprwrd: '0:r:x116 1:p:1000 5:b:500 10:r:193 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 118,
          stps: 10030,
          version: 20260714,
          start: 20260824,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]8/24~8/30の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 8/24～8/30',
          stprwrd: '0:r:x117 1:p:1000 5:b:500 10:r:194 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 119,
          stps: 10030,
          version: 20260714,
          start: 20260831,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]8/31~9/6の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 8/31～9/6',
          stprwrd: '0:r:x118 1:p:1000 5:b:500 10:r:195 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 127,
          stps: 10030,
          version: 20260825,
          start: 20260907,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]9/7~9/13の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 9/7～9/13',
          stprwrd: '0:r:x119 1:p:1000 5:b:500 10:r:200 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 128,
          stps: 10030,
          version: 20260825,
          start: 20260914,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]9/14~9/20の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 9/14～9/20',
          stprwrd: '0:r:x127 1:p:1000 5:b:500 10:r:201 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 129,
          stps: 10030,
          version: 20260825,
          start: 20260921,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]9/21~9/27の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 9/21～9/27',
          stprwrd: '0:r:x128 1:p:1000 5:b:500 10:r:202 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 130,
          stps: 10030,
          version: 20260825,
          start: 20260928,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]9/28~10/4の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 9/28～10/4',
          stprwrd: '0:r:x129 1:p:1000 5:b:500 10:r:203 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 131,
          stps: 10030,
          version: 20260929,
          start: 20261005,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]10/5~10/11の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 10/5～10/11',
          stprwrd: '0:r:x130 1:p:1000 5:b:500 10:d:30 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 132,
          stps: 10030,
          version: 20260929,
          start: 20261012,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]10/12~10/18の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 10/12～10/18',
          stprwrd: '0:r:x131 1:p:1000 5:b:500 10:r:204 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 133,
          stps: 10030,
          version: 20260929,
          start: 20261019,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]10/19~10/25の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 10/19～10/25',
          stprwrd: '0:r:x132 1:p:1000 5:b:500 10:r:205 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 134,
          stps: 10030,
          version: 20260929,
          start: 20261026,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]10/26~11/1の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 10/26～11/1',
          stprwrd: '0:r:x133 1:p:1000 5:b:500 10:r:206 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 135,
          stps: 10030,
          version: 20261027,
          start: 20261102,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]11/2~11/8の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 11/2～11/8',
          stprwrd: '0:r:x134 1:p:1000 5:b:500 10:d:31 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 136,
          stps: 10030,
          version: 20261027,
          start: 20261109,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]11/9~11/15の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 11/9～11/15',
          stprwrd: '0:r:x135 1:p:1000 5:b:500 10:r:207 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 137,
          stps: 10030,
          version: 20261027,
          start: 20261116,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]11/16~11/22の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 11/16～11/22',
          stprwrd: '0:r:x136 1:p:1000 5:b:500 10:r:208 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 138,
          stps: 10030,
          version: 20261027,
          start: 20261123,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]11/23~11/29の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 11/23～11/29',
          stprwrd: '0:r:x137 1:p:1000 5:b:500 10:r:209 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 139,
          stps: 10030,
          version: 20261027,
          start: 20261130,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]11/30~12/6の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 11/30～12/6',
          stprwrd: '0:r:x138 1:p:1000 5:b:500 10:r:210 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 140,
          stps: 10030,
          version: 20261124,
          start: 20261207,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]12/7~12/13の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 12/7～12/13',
          stprwrd: '0:r:x139 1:p:1000 5:b:500 10:r:211 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 141,
          stps: 10030,
          version: 20261124,
          start: 20261214,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]12/14~12/20の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 12/14～12/20',
          stprwrd: '0:r:x140 1:p:1000 5:b:500 10:d:32 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 142,
          stps: 10030,
          version: 20261124,
          start: 20261221,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]12/21~12/27の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 12/21～12/27',
          stprwrd: '0:r:x141 1:p:1000 5:b:500 10:r:212 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 143,
          stps: 10030,
          version: 20261124,
          start: 20261228,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]12/28~1/3の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 12/28～1/3',
          stprwrd: '0:r:x142 1:p:1000 5:b:500 10:r:213 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 144,
          stps: 10030,
          version: 20261221,
          start: 20270104,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/4~1/10の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/4～1/10',
          stprwrd: '0:r:x143 1:p:1000 5:b:500 10:r:214 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 145,
          stps: 10030,
          version: 20261221,
          start: 20270111,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/11~1/17の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/11～1/17',
          stprwrd: '0:r:x144 1:p:1000 5:b:500 10:r:215 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 146,
          stps: 10030,
          version: 20261221,
          start: 20270118,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/18~1/24の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/18～1/24',
          stprwrd: '0:r:x145 1:p:1000 5:b:500 10:r:216 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        },
        {
          stmpid: 147,
          stps: 10030,
          version: 20261221,
          start: 20270125,
          stmpHdJ: '[sz:22][c:DAC491]▽ウィークリースタンプボーナス!',
          stmpFtJ: '[sz:22]1/25~1/31の間、ポルテを遊ぶとスタンプを獲得できます',
          stmpHd: '[sz:22][c:DAC491]SPECIAL STAMP BONUS',
          stmpFt: '[sz:22]YOU CAN GET A STAMP AND BONUS! :)[br:5]TERM: 1/25～1/31',
          stprwrd: '0:r:x146 1:p:1000 5:b:500 10:r:217 11:p:1000 15:b:500 20:p:5000 21:p:1000 25:b:500 30:p:5000'
        }
      ]
    }
  }  
}

export const EVENT_ITEMS7 = {
  "bpls5sdvx7_1": ['2318'],
  "bpls5sdvx7_2": ['2319'],
  "bpls5sdvx7_3": ['2320'],
  "bpls5sdvx7_4": ['2321'],
  "bpls5sdvx7_5": ['2322'],
  "bpls5sdvx7_6": ['2323'],
  "bpls5sdvx7_7": ['2324'],
  "bpls5sdvx7_8": ['2325'],
  "bpls5sdvx7_9": ['2326'],
  "bpls5sdvx7_10": ['2327'],
  "2026apica": ['6501'],
  "crossresonance_1": ['2231'],
  "crossresonance_2": ['2232'],
  "crossresonance_3": ['2233'],
  "crossresonance_4": ['2260'],
  "crossresonance_5": ['2261'],
  "crossresonance_6": ['2262'],
  "crossresonance_7": ['2284'],
  "crossresonance_8": ['2285'],
  "crossresonance_9": ['2286'],
  "crossresonance_10": ['2339'],
  "crossresonance_11": ['2340'],
  "crossresonance_12": ['2341'],
  "crossresonance_13": ['2370'],
  "crossresonance_14": ['2371'],
  "crossresonance_15": ['2372'],
  "bpls5apica_1": ['5547'],
  "bpls5apica_2": ['5548'],
  "bpls5apica_3": ['5549'],
  "bpls5apica_4": ['5550'],
  "bpls5apica_5": ['5551'],
  "bpls5apica_6": ['5552'],
  "bpls5apica_7": ['5553'],
  "popncheers_1": ['2357'],
  "popncheers_2": ['2356'],
  "popncheers_3": ['2355'],
  "14thannivap": ['6502'],
  "bpls5tripletribe2_1": ['2360'],
  "bpls5tripletribe2_2": ['2358'],
  "bpls5tripletribe2_3": ['2359'],
  "bpls5tripletribe2_4": ['2361'],
  "bpls5tripletribe2_5": ['2362'],
  "valentines2026": ['6504'],
  "bpls5tripletribe3_1": ['2378'],
  "bpls5tripletribe3_2": ['2380'],
  "bpls5tripletribe3_3": ['2382'],
  "2026noryosai_1": ['2401'],
  "2026noryosai_2": ['2402'],
  "2026noryosai_3": ['2403'],
  "2026noryosai_4": ['2398'],
  "2026noryosai_5": ['2399'],
  "2026noryosai_6": ['2400'],
  "qmaapica": ['6509'],
  "holodorisub_1": ['913'],
  "holodorisub_2": ['914'],
  "holodorisub_3": ['915'],
  "holodorisub_4": ['916'],
  "bpls6_1": ['2434'],
  "bpls6_2": ['2435'],
  "bpls6_3": ['2436'],
  "bpls6_4": ['2437'],
  "bpls6_5": ['2438'],
  "xtribute_1": ['2492'],
  "xtribute_2": ['2491'],
  "xtribute_3": ['2490'],
  "xtribute_4": ['2489'],
  "clapswap_1": ['2495'],
  "2027apica": ['6514']
}

// rule: 0 score 1 point 2 vote
// rank_match_target: 0 arena 1 single 2 mega
export const CURRENT_ARENA7 = {
  season: 4,
  rule: 1,
  rank_match_target: 0,
  time_start: BigInt(Date.parse('17 Dec 2026 08:00:00 GMT')),
  time_end: BigInt(Date.parse('12 Jan 2027 15:59:59 GMT')),
  shop_start: BigInt(Date.parse('17 Dec 2026 08:00:00 GMT')),
  shop_end: BigInt(Date.parse('12 Jan 2027 15:59:59 GMT'))
}

// catalog_id, catalog_type, price, item_type, item_id, param 

export const ARENA_STATION_ITEMS7 = {
  'None': {},
  'Set 1': {
    items: [
      [1, 1, 1250, 11, 82, 1],
      [1, 1, 3750, 11, 95, 1],
      [1, 1, 3750, 11, 101, 1],
      [1, 1, 3750, 11, 104, 1],
      [1, 1, 3750, 11, 112, 1],
      [1, 1, 8000, 0, 697, 8],
      [1, 1, 8000, 0, 623, 8],
      [1, 1, 4000, 0, 353, 8],
      [1, 1, 4000, 0, 152, 8],
      [1, 1, 2000, 0, 770, 8]
    ],
    version: 20260421
  },
  'Set 2': {
    items: [
      [1, 1, 1250, 11, 8, 1],
      [1, 1, 1250, 11, 80, 1],
      [1, 1, 1250, 11, 52, 1],
      [1, 1, 1250, 11, 93, 1],
      [1, 1, 3750, 11, 102, 1],
      [1, 1, 8000, 0, 220, 8],
      [1, 1, 4000, 0, 683, 8],
      [1, 1, 2000, 0, 317, 8]
    ],
    version: 20260714
  },
  'Set 3': {
    items: [
      [1, 1, 1250, 11, 82, 1],
      [1, 1, 4000, 0, 302, 8],
      [1, 1, 4000, 0, 801, 8],
      [1, 1, 4000, 0, 67, 8],
      [1, 1, 2000, 0, 146, 8],
      [1, 1, 2000, 0, 175, 8],
      [1, 1, 2000, 1, 1526, 1],
      [1, 1, 2000, 1, 1538, 1],
      [1, 1, 2000, 1, 1527, 1],
      [1, 1, 2000, 1, 1529, 1],
      [1, 1, 2000, 1, 1530, 1],
      [1, 1, 2000, 1, 1531, 1],
      [1, 1, 2000, 1, 1532, 1],
      [1, 1, 2000, 1, 1533, 1],
      [1, 1, 2000, 1, 1534, 1],
    ],
    version: 20260929
  },
  'Set 4': {
    items: [
      [1, 1, 1250, 11, 29, 1],
      [1, 1, 1250, 11, 83, 1],
      [1, 1, 2000, 1, 2509, 1],
      [1, 1, 2000, 1, 2569, 1],
      [1, 1, 2000, 1, 3504, 1],
      [1, 1, 2000, 1, 3592, 1],
      [1, 1, 8000, 0, 269, 8],
      [1, 1, 4000, 0, 581, 8],
      [1, 1, 2000, 0, 662, 8],
      [1, 1, 8000, 0, 697, 8],
      [1, 1, 8000, 0, 623, 8],
      [1, 1, 4000, 0, 353, 8],
      [1, 1, 4000, 0, 152, 8],
      [1, 1, 2000, 0, 770, 8]
    ],
    version: 20261208
  }
}

export const VALGENE7 = {
  info: [
    {
      valgene_name: "ヴァルキリージェネレーター　第18弾",
      valgene_name_english: "Valkyrie Generator Vol. 18",
      valgene_id: 19,
      version: 20260303,
      start: 20260305
    },
    {
      valgene_name: "ヴァルキリージェネレーター　第19弾",
      valgene_name_english: "Valkyrie Generator Vol. 19",
      valgene_id: 20,
      version: 20260615,
      start: 20260618
    },
    {
      valgene_name: "ヴァルキリージェネレーター　第20弾",
      valgene_name_english: "Valkyrie Generator Vol. 20",
      valgene_id: 21,
      version: 20260901,
      start: 20260903
    },
    {
      valgene_name: "ヴァルキリージェネレーター 「ホロライブドリームス × BEMANI」",
      valgene_name_english: "Valkyrie Generator (hololive Dreams x BEMANI)",
      valgene_id: 22,
      version: 20260915,
      start: 20260920
    },
    {
      valgene_name: "ヴァルキリージェネレーター　第21弾",
      valgene_name_english: "Valkyrie Generator Vol. 21",
      valgene_id: 23,
      version: 20261110,
      start: 20261112
    },
  ],
  rarity: {
    "11": 5,
    "17": 20,
    "18": 15,
    "19": 10,
    "20": 15,
  },
  catalog: [
    {
      volume: 19,
      items: [
        {
          type: 11, // nemsys crew
          item_ids: [180, 181]
        },
        {
          type: 18, // submonitor bg
          item_ids: [796, 797, 798, 799, 800, 801, 802, 803, 804, 805, 806, 807, 808, 809, 810, 811, 812, 813, 814, 815]
        },
        {
          type: 19, // bgm
          item_ids: [93, 94, 95, 96, 97, 98, 99, 100, 101]
        },
        {
          type: 20, // nemsys
          item_ids: [48]
        }
      ]
    },
    {
      volume: 20,
      items: [
        {
          type: 11,
          item_ids: [184, 185, 186, 187, 188, 189, 190, 191, 192, 193]
        },
        {
          type: 18,
          item_ids: [862, 863, 864, 865, 866, 867, 868, 869, 870, 871]
        },
        {
          type: 19,
          item_ids: [102, 103, 104, 105, 106, 107, 108, 109, 110, 111]
        },
        {
          type: 20,
          item_ids: [49, 50, 51, 52, 53, 54, 55, 56, 57, 58]
        }
      ]
    },
    {
      volume: 21,
      items: [
        {
          type: 11,
          item_ids: [200]
        },
        {
          type: 18,
          item_ids: [917, 918, 919, 920, 921, 922, 923, 924, 925, 926, 927, 928, 929, 930, 931, 932, 933, 934, 935, 936, 937, 938, 939, 940, 941, 942, 943, 944, 945, 946]
        },
        {
          type: 19,
          item_ids: [112, 113, 114]
        },
        {
          type: 20,
          item_ids: [59]
        }
      ]
    },
    {
      volume: 22,
      items: [
        {
          type: 18,
          item_ids: [947, 948, 949, 950, 951, 952, 953, 954, 955, 956, 957, 958, 959, 960, 961, 962, 963, 964]
        }
      ]
    },
    {
      volume: 23,
      items: [
        {
          type: 11,
          item_ids: [201, 202, 203, 204, 205, 206, 207, 208, 209, 210]
        },
        {
          type: 18,
          item_ids: [965, 966, 967, 968, 969, 970, 971, 972, 973, 974]
        },
        {
          type: 19,
          item_ids: [115, 116, 117, 118, 119, 120, 121, 122, 123, 124]
        },
        {
          type: 20,
          item_ids: [60, 61, 62, 63, 64, 65, 66, 67, 68, 69]
        }
      ]
    },
  ]
}

export const PREGENE7 = [
  {
    id: 23,
    items: {
      crew: [178],
      stamp: [535, 536, 537, 538, 539, 540, 541, 542, 543, 544],
      subbg: [763, 764, 765, 766, 767, 768, 769, 770, 771, 772, 773, 774, 775, 776, 777, 778, 779, 780, 781]
    },
    probability: [0.05, 0.39, 0.6]
  },
  {
    id: 24,
    items: {
      crew: [179],
      stamp: [545, 546, 547, 548, 549, 550, 551, 552, 553, 554],
      subbg: [782, 783, 784, 785, 786, 787, 788, 789, 790, 791, 792, 793, 794, 795]
    },
    probability: [0.05, 0.39, 0.6]
  },
  {
    id: 25,
    items: {
      crew: [182],
      stamp: [555, 556, 557, 558, 559, 560, 561, 562, 563, 564],
      subbg: [816, 817, 818, 819, 820, 821, 822, 823, 824, 825, 826, 827, 828, 829, 830, 831, 832, 833, 834, 835, 836, 837, 838, 839, 840, 841, 842],
      sysbg: [20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]
    },
    probability: [0.05, 0.42, 0.84, 0.9]
  },
  {
    id: 26,
    items: {
      crew: [183],
      stamp: [565, 566, 567, 568, 569, 570, 571, 572, 573, 574],
      subbg: [843, 844, 845, 846, 847, 848, 849, 850, 851, 852, 853, 854, 855, 856, 857, 858, 859, 860, 861]
    },
    probability: [0.05, 0.39, 0.6]
  },
  {
    id: 27,
    items: {
      crew: [196],
      stamp: [575, 576, 577, 578, 579, 580, 581, 582, 583, 584],
      subbg: [872, 873, 874, 875, 876, 877, 878, 879, 880, 881, 882, 883, 884, 885],
      sysbg: [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42]
    },
    probability: [0.05, 0.42, 0.84, 0.9]
  },
  {
    id: 28,
    items: {
      crew: [199],
      stamp: [585, 586, 587, 588, 589, 590, 591, 592, 593, 594, 595, 596, 597],
      subbg: [886, 887, 888, 889, 890, 891, 892, 893, 894, 895, 896, 897, 898, 899, 900, 901, 902, 903, 904, 905, 906, 907, 908, 909, 910, 911, 912]
    },
    probability: [0.05, 0.39, 0.6]
  },
  {
    id: 29,
    items: {
      crew: [211],
      stamp: [598, 599, 600, 601, 602, 603, 604, 605, 606, 607],
      subbg: [975, 976, 977, 978, 979, 980, 981, 982, 983, 984, 985, 986, 987, 988, 989, 990, 991, 992, 993, 994, 995, 996, 997, 998, 999, 1000, 1001, 1002, 1003]
    },
    probability: [0.05, 0.39, 0.6]
  },
]

export const APIGENE7 = {
  info: [
    {
      apigene_id: 1,
      name: 'アピールパーツジェネレーター 第1弾',
      name_english: 'APPEAL PARTS GENERATOR VOL. 1',
      common_rate: 60,
      uncommon_rate: 30,
      rare_rate: 1,
      price: 100,
      no_duplicate: false,
      version: 20251224
    }
  ],
  rarity: {
    '23': 1,
    '24': 0
  },
  catalog: [
    {
      volume: 1,
      items: [
        {
          type: 23,
          item_ids: Array.from({ length: 26 }, (_, i) => i + 1)

        },
        {
          type: 24,
          item_ids: Array.from({ length: 136 }, (_, i) => i + 1)
        }
      ]
    }
  ]
}

export const COURSES7 = [
  {
    id: 1,
    name: "SKILL ANALYZER 第1回 Aコース",
    version: 20260512,
    isNew: 0,
    hasGod: 0,
    courses: [
      {
        id: 1,
        type: 0,
        name: "SKILL ANALYZER Level.01",
        level: 1,
        nameID: 1,
        assist: 1,
        tracks: [
          { no: 0, mid: 1220, mty: 0 },
          { no: 1, mid: 914, mty: 0 }, 
          { no: 2, mid: 1908, mty: 0 } 
        ],
      },
      {
        id: 2,
        type: 0,
        name: "SKILL ANALYZER Level.02",
        level: 2,
        nameID: 2,
        assist: 1,
        tracks: [
          { no: 0, mid: 768, mty: 1 },
          { no: 1, mid: 312, mty: 1 },  
          { no: 2, mid: 42, mty: 1 }  
        ],
      },
      {
        id: 3,
        type: 0,
        name: "SKILL ANALYZER Level.03",
        level: 3,
        nameID: 3,
        assist: 1,
        tracks: [
          { no: 0, mid: 1015, mty: 1 },
          { no: 1, mid: 246, mty: 1 },  
          { no: 2, mid: 2354, mty: 1 } 
        ],
      },
      {
        id: 4,
        type: 0,
        name: "SKILL ANALYZER Level.04",
        level: 4,
        nameID: 4,
        assist: 1,
        tracks: [
          { no: 0, mid: 383, mty: 1 }, 
          { no: 1, mid: 2274, mty: 1 }, 
          { no: 2, mid: 1417, mty: 1 } 
        ],
      },
      {
        id: 5,
        type: 0,
        name: "SKILL ANALYZER Level.05",
        level: 5,
        nameID: 5,
        assist: 1,
        tracks: [
          { no: 0, mid: 1224, mty: 1 },  
          { no: 1, mid: 2118, mty: 1 },  
          { no: 2, mid: 66, mty: 2 }  
        ],
      },
      {
        id: 6,
        type: 0,
        name: "SKILL ANALYZER Level.06",
        level: 6,
        nameID: 6,
        assist: 1,
        tracks: [
          { no: 0, mid: 1675, mty: 2 },  
          { no: 1, mid: 1818, mty: 2 }, 
          { no: 2, mid: 1068, mty: 2 }  
        ],
      },
      {
        id: 7,
        type: 0,
        name: "SKILL ANALYZER Level.07",
        level: 7,
        nameID: 7,
        assist: 1,
        tracks: [
          { no: 0, mid: 1186, mty: 2 },  
          { no: 1, mid: 225, mty: 2 },  
          { no: 2, mid: 1206, mty: 2 }  
        ],
      },
      {
        id: 8,
        type: 0,
        name: "SKILL ANALYZER Level.08",
        level: 8,
        nameID: 8,
        assist: 0,
        tracks: [
          { no: 0, mid: 425, mty: 2 },  
          { no: 1, mid: 1964, mty: 2 },  
          { no: 2, mid: 173, mty: 2 }  
        ],
      },
      {
        id: 9,
        type: 0,
        name: "SKILL ANALYZER Level.09",
        level: 9,
        nameID: 9,
        assist: 0,
        tracks: [
          { no: 0, mid: 1124, mty: 4 },  
          { no: 1, mid: 275, mty: 3 },  
          { no: 2, mid: 1504, mty: 4 }  
        ],
      },
      {
        id: 10,
        type: 0,
        name: "SKILL ANALYZER Level.10",
        level: 10,
        nameID: 10,
        assist: 0,
        tracks: [
          { no: 0, mid: 429, mty: 2 }, 
          { no: 1, mid: 1622, mty: 4 }, 
          { no: 2, mid: 259, mty: 2 } 
        ],
      },
      {
        id: 11,
        type: 1,
        name: "SKILL ANALYZER Level.11",
        level: 11,
        nameID: 11,
        assist: 0,
        tracks: [
          { no: 0, mid: 912, mty: 3 }, 
          { no: 1, mid: 2090, mty: 4 }, 
          { no: 2, mid: 2320, mty: 4 } 
        ],
      },
      {
        id: 12,
        type: 1,
        name: "SKILL ANALYZER Level.∞",
        level: 12,
        nameID: 12,
        assist: 0,
        tracks: [
          { no: 0, mid: 1763, mty: 4 }, 
          { no: 1, mid: 2168, mty: 4 }, 
          { no: 2, mid: 1902, mty: 4 } 
        ],
      },
    ],
  },
  {
    id: 2,
    name: "SKILL ANALYZER 第1回 Bコース",
    version: 20260512,
    isNew: 0,
    hasGod: 0,
    courses: [
      {
        id: 1,
        type: 0,
        name: "SKILL ANALYZER Level.01",
        level: 1,
        nameID: 1,
        assist: 1,
        tracks: [
          { no: 0, mid: 2392, mty: 0 },  
          { no: 1, mid: 110, mty: 1 },  
          { no: 2, mid: 1136, mty: 0 }    
        ],
      },
      {
        id: 2,
        type: 0,
        name: "SKILL ANALYZER Level.02",
        level: 2,
        nameID: 2,
        assist: 1,
        tracks: [
          { no: 0, mid: 566, mty: 1 },  
          { no: 1, mid: 142, mty: 1 },  
          { no: 2, mid: 105, mty: 1 }  
        ],
      },
      {
        id: 3,
        type: 0,
        name: "SKILL ANALYZER Level.03",
        level: 3,
        nameID: 3,
        assist: 1,
        tracks: [
          { no: 0, mid: 949, mty: 1 },  
          { no: 1, mid: 1402, mty: 1 },  
          { no: 2, mid: 841, mty: 1 }  
        ],
      },
      {
        id: 4,
        type: 0,
        name: "SKILL ANALYZER Level.04",
        level: 4,
        nameID: 4,
        assist: 1,
        tracks: [
          { no: 0, mid: 759, mty: 1 },   
          { no: 1, mid: 1884, mty: 1 },  
          { no: 2, mid: 116, mty: 1 }  
        ],
      },
      {
        id: 5,
        type: 0,
        name: "SKILL ANALYZER Level.05",
        level: 5,
        nameID: 5,
        assist: 1,
        tracks: [
          { no: 0, mid: 1478, mty: 1 },  
          { no: 1, mid: 1112, mty: 2 },  
          { no: 2, mid: 1781, mty: 1 }  
        ],
      },
      {
        id: 6,
        type: 0,
        name: "SKILL ANALYZER Level.06",
        level: 6,
        nameID: 6,
        assist: 1,
        tracks: [
          { no: 0, mid: 1721, mty: 2 },  
          { no: 1, mid: 487, mty: 2 },  
          { no: 2, mid: 1142, mty: 2 }  
        ],
      },
      {
        id: 7,
        type: 0,
        name: "SKILL ANALYZER Level.07",
        level: 7,
        nameID: 7,
        assist: 1,
        tracks: [
          { no: 0, mid: 2175, mty: 2 },  
          { no: 1, mid: 1336, mty: 2 },  
          { no: 2, mid: 1863, mty: 2 }  
        ],
      },
      {
        id: 8,
        type: 0,
        name: "SKILL ANALYZER Level.08",
        level: 8,
        nameID: 8,
        assist: 0,
        tracks: [
          { no: 0, mid: 1074, mty: 4 },  
          { no: 1, mid: 1837, mty: 2 },  
          { no: 2, mid: 2169, mty: 2 }  
        ],
      },
      {
        id: 9,
        type: 0,
        name: "SKILL ANALYZER Level.09",
        level: 9,
        nameID: 9,
        assist: 0,
        tracks: [
          { no: 0, mid: 1502, mty: 2 },  
          { no: 1, mid: 69, mty: 3 },  
          { no: 2, mid: 2270, mty: 4 }  
        ],
      },
      {
        id: 10,
        type: 0,
        name: "SKILL ANALYZER Level.10",
        level: 10,
        nameID: 10,
        assist: 0,
        tracks: [
          { no: 0, mid: 2345, mty: 4 }, 
          { no: 1, mid: 68, mty: 3 },  
          { no: 2, mid: 229, mty: 2 }
        ],
      },
      {
        id: 11,
        type: 1,
        name: "SKILL ANALYZER Level.11",
        level: 11,
        nameID: 11,
        assist: 0,
        tracks: [
          { no: 0, mid: 1742, mty: 4 }, 
          { no: 1, mid: 2143, mty: 4 }, 
          { no: 2, mid: 333, mty: 3 } 
        ],
      },
      {
        id: 12,
        type: 1,
        name: "SKILL ANALYZER Level.∞",
        level: 12,
        nameID: 12,
        assist: 0,
        tracks: [
          { no: 0, mid: 2349, mty: 4 }, 
          { no: 1, mid: 1612, mty: 4 }, 
          { no: 2, mid: 1185, mty: 4 }  
        ],
      },
    ],
  },
  {
    id: 3,
    name: "音戯探偵ひなビタ♫ 黒猫探偵社入社試験",
    version: 20260512,
    isNew: 0,
    hasGod: 0,
    courses: [
      {
        id: 1,
        type: 0,
        name: "音戯探偵ひなビタ♫(NOV)",
        level: 0,
        nameID: 13,
        assist: 0,
        tracks: [
          { no: 0, mid: 2333, mty: 0 },
          { no: 1, mid: 2336, mty: 0 }, 
          { no: 2, mid: 2337, mty: 0 } 
        ],
      },
      {
        id: 2,
        type: 0,
        name: "音戯探偵ひなビタ♫(ADV)",
        level: 0,
        nameID: 13,
        assist: 0,
        tracks: [
          { no: 0, mid: 2334, mty: 1 },
          { no: 1, mid: 2333, mty: 1 },  
          { no: 2, mid: 2335, mty: 1 }  
        ],
      },
      {
        id: 3,
        type: 0,
        name: "音戯探偵ひなビタ♫(EXH)",
        level: 0,
        nameID: 13,
        assist: 0,
        tracks: [
          { no: 0, mid: 2335, mty: 2 },
          { no: 1, mid: 2337, mty: 2 },  
          { no: 2, mid: 2336, mty: 2 } 
        ],
      },
      {
        id: 4,
        type: 0,
        name: "音戯探偵ひなビタ♫(MXM)",
        level: 0,
        nameID: 13,
        assist: 0,
        tracks: [
          { no: 0, mid: 2337, mty: 4 }, 
          { no: 1, mid: 2332, mty: 4 }, 
          { no: 2, mid: 2336, mty: 4 } 
        ],
      },
    ],
  },
  {
    id: 4,
    name: "THE VOLTENIZER 2026",
    version: 20260512,
    isNew: 1,
    hasGod: 0,
    courses: [
      {
        id: 1,
        type: 0,
        name: "THE VOLTENIZER 2026 予選コース(フリー部門)",
        level: 0,
        nameID: 14,
        assist: 0,
        tracks: [
          { no: 0, mid: 1919, mty: 4 },
          { no: 1, mid: 2010, mty: 4 }, 
          { no: 2, mid: 1273, mty: 4 }, 
          { no: 3, mid: 791, mty: 3 } 
        ],
      },
      {
        id: 2,
        type: 0,
        name: "THE VOLTENIZER 2026 予選コース(U-20部門)",
        level: 0,
        nameID: 14,
        assist: 0,
        tracks: [
          { no: 0, mid: 1043, mty: 4 },
          { no: 1, mid: 1958, mty: 4 },  
          { no: 2, mid: 2323, mty: 4 },  
          { no: 3, mid: 367, mty: 3 }
        ],
      },
      {
        id: 3,
        type: 0,
        name: "THE VOLTENIZER 2026 エンジョイコース(フリー部門)",
        level: 0,
        nameID: 14,
        assist: 0,
        tracks: [
          { no: 0, mid: 1919, mty: 1 },
          { no: 1, mid: 2010, mty: 1 }, 
          { no: 2, mid: 1273, mty: 1 }, 
          { no: 3, mid: 791, mty: 1 } 
        ],
      },
      {
        id: 4,
        type: 0,
        name: "THE VOLTENIZER 2026 エンジョイコース(U-20部門)",
        level: 0,
        nameID: 14,
        assist: 0,
        tracks: [
          { no: 0, mid: 1043, mty: 1 },
          { no: 1, mid: 1958, mty: 1 },  
          { no: 2, mid: 2323, mty: 1 },  
          { no: 3, mid: 367, mty: 1 }
        ],
      },
    ]
  }
]

export const INFORMATION7 = [
  { id: 50, version: 20260421, start: 20260423, str: '[img:info/260423_info_shiranui.png:]'},
  { id: 51, version: 20260615, start: 20260616, str: '[img:info/260616_info_noryosai.png:]'},
  { id: 52, version: 20260630, start: 20260702, str: '[img:info/260702_info_generator.png:]'},
  { id: 53, version: 20260804, start: 20260806, str: '[img:info/260806_voltenizer_stamp.png:]'},
  { id: 54, version: 20260825, start: 20260827, str: '[img:info/260827_info_generator.png:]'}
] 

export const MEGAMIX_SONGS_5 = [
  1762, 1763, 1764, 1765, 1811, 2199, 2225, 2226, 2227, 2253,
  2254, 2255, 2256, 2257, 2258, 2259, 2314, 2315, 2316, 2317,
  2318, 2319, 2320, 2321, 2322, 2323, 2324, 2325, 2326, 2327,
  2328, 2329, 2330, 2331, 2363, 2364, 2365, 2366, 2367, 2368,
  2369, 2383, 2393, 2394, 2395, 2396, 2397, 2388, 2389, 2390,
  2391, 2404, 2405
]


export const VOICES7 = [
  // rasis
  [
    { id: 4, voices: [0, 14, 32], skins: [0, 1] },
    { id: 8, voices: [0, 14, 32], skins: [0] },
    { id: 17, voices: [0, 14, 32], skins: [0] },
    { id: 51, voices: [0, 14, 32], skins: [0] },
    { id: 88, voices: [0, 14, 32], skins: [0] },
    { id: 95, voices: [0, 14, 32], skins: [0] },
    { id: 113, voices: [0, 14, 32], skins: [0] },
    { id: 114, voices: [0, 14, 32], skins: [0, 2] },
    { id: 115, voices: [0, 14, 32], skins: [0, 2] },
    { id: 128, voices: [0, 14, 32], skins: [0] },
    { id: 133, voices: [0, 14, 32], skins: [0] },
    { id: 150, voices: [0, 14, 32], skins: [0] },
    { id: 171, voices: [0, 14, 32], skins: [0] },
    { id: 178, voices: [0, 14, 32], skins: [0] },
    { id: 180, voices: [0, 14, 32], skins: [0] },
    { id: 201, voices: [0, 14, 32], skins: [0] }
  ],
  // grace
  [
    { id: 59, voices: [3, 28, 31], skins: [0] },
    { id: 83, voices: [3, 28, 31], skins: [0] },
    { id: 102, voices: [3, 28, 31], skins: [0] },
    { id: 116, voices: [3, 28, 31], skins: [0] },
    { id: 117, voices: [3, 28, 31], skins: [0] },
    { id: 118, voices: [3, 28, 31], skins: [0] },
    { id: 129, voices: [3, 28, 31], skins: [0] },
    { id: 136, voices: [3, 28, 31], skins: [0] },
    { id: 159, voices: [3, 28, 31], skins: [0] },
    { id: 173, voices: [3, 28, 31], skins: [0, 1, 2, 3] },
    { id: 177, voices: [3, 28, 31], skins: [0] },
    { id: 181, voices: [3, 28, 31], skins: [0] },
    { id: 202, voices: [3, 28, 31], skins: [0] },
  ],
  // kureha
  [
    { id: 6, voices: [2], skins: [0] },
    { id: 52, voices: [2], skins: [0] },
    { id: 66, voices: [2], skins: [0] },
    { id: 96, voices: [2], skins: [0] },
    { id: 109, voices: [2], skins: [0] },
    { id: 134, voices: [2], skins: [0] },
  ],
  // nearnoah
  [
    { id: 7, voices: [18], skins: [0] },
    { id: 29, voices: [18], skins: [0] },
    { id: 67, voices: [18], skins: [0] },
    { id: 103, voices: [18], skins: [0] },
    { id: 120, voices: [18], skins: [0] },
    { id: 161, voices: [18], skins: [0, 2] },
  ],
  // kanade
  [
    { id: 10, voices: [8, 9], skins: [0] },
    { id: 82, voices: [8, 9], skins: [0] },
    { id: 142, voices: [8, 9], skins: [0, 2] },
    { id: 185, voices: [8, 9], skins: [0] },
  ],
  // right
  [
    { id: 2, voices: [15], skins: [0] },
    { id: 101, voices: [15], skins: [0] },
    { id: 151, voices: [15], skins: [0] },
    { id: 168, voices: [15], skins: [0] },
  ],
  // left
  [
    { id: 3, voices: [16], skins: [0, 2] },
    { id: 105, voices: [16], skins: [0] },
    { id: 152, voices: [16], skins: [0] },
    { id: 169, voices: [16], skins: [0] },
  ],
  // maxima
  [
    { id: 5, voices: [4], skins: [0] },
    { id: 34, voices: [4], skins: [0, 2] },
    { id: 137, voices: [4], skins: [0] },
  ],
  // natsuhi
  [
    { id: 35, voices: [11], skins: [0] },
    { id: 106, voices: [11], skins: [0] },
    { id: 146, voices: [11], skins: [0] },
  ],
  // cocona
  [
    { id: 36, voices: [12], skins: [0] },
    { id: 107, voices: [12], skins: [0] },
    { id: 147, voices: [12], skins: [0] },
  ],
  // konoha
  [
    { id: 30, voices: [34, 35], skins: [0] },
    { id: 80, voices: [34, 35], skins: [0] },
    { id: 112, voices: [34, 35], skins: [0] },
    { id: 182, voices: [34, 35], skins: [0, 1] },
  ],
  // tsumabuki
  [
    { id: 119, voices: [5], skins: [0] },
    { id: 138, voices: [5], skins: [0] },
  ],
  // meu
  [
    { id: 19, voices: [22], skins: [0] },
    { id: 166, voices: [22], skins: [0] }
  ]
]

export const EXTENDS7 = [
  {
    version: 20260203,
    start: 20260203,
    type: 21,
    id: 0,
    params: [
      0, 0, 0, 0, 0,
      "demo/260205_miku_demo.mp4",
      "demo/260205_miku_demo.s3v",
      "",
      "",
      ""
    ]
  },
  {
    version: 0,
    start: 0,
    id: 91,
    type: 17,
    params: [
      0, 0, 0, 0, 0,
      MEGAMIX_SONGS.join(','),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 0,
    start: 0,
    id: 92,
    type: 17,
    params: [
      0, 0, 0, 0, 0,
      MEGAMIX_SONGS_2.join(','),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 0,
    start: 0,
    id: 93,
    type: 17,
    params: [
      0, 0, 0, 0, 0,
      MEGAMIX_SONGS_3.join(','),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 0,
    start: 0,
    id: 94,
    type: 17,
    params: [
      0, 0, 0, 0, 0,
      MEGAMIX_SONGS_4.join(','),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20260901,
    start: 20260903,
    id: 95,
    type: 17,
    params: [
      0, 0, 0, 0, 0,
      MEGAMIX_SONGS_5.join(','),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[0].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[1].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[2].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[3].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[4].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20251224,
    start: 20251224,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[5].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20260113,
    start: 20260115,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[6].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20261124,
    start: 20261126,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[7].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20261221,
    start: 20261231,
    id: 1,
    type: 18,
    params: [
      0, 0, 0, 20, 0,
      BLASTER_GATE7[8].join(' '),
      '',
      '',
      '',
      '',
    ],
  },
  {
    version: 20260512,
    start: 20260512,
    id: 1,
    type: 4,
    params: [
      0, 1, 1, 0, 0,
      "",
      "13,0, 音戯探偵 ,[sz:40],[sz:40]",
      "14,0,風 雲,[sz:40],[sz:40]",
      "",
      ""
    ]
  }
]

export const EGSONGS_LOCKED = {
  "crossresonance" : [2231, 2232, 2233, 2260, 2261, 2262, 2284, 2285, 2286, 2339, 2340, 2341]
}

export const MUSIC_OVERRIDE7 = [
  {
    music_id: 2235,
    start: 20260212,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2236,
    start: 20260212,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2237,
    start: 20260212,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2238,
    start: 20260212,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2239,
    start: 20260212,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2293,
    start: 20260212,
    date: 20260430,
    charts: {}
  },
  {
    music_id: 2294,
    start: 20260212,
    date: 20260430,
    charts: {}
  },
  {
    music_id: 2309,
    start: 20260212,
    date: 20260430,
    charts: {}
  },
  {
    music_id: 2313,
    start: 20260212,
    date: 20260430,
    charts: {}
  },
  {
    music_id: 2392,
    start: 20260212,
    date: 20260430,
    charts: {}
  },
  {
    music_id: 2246,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2247,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2249,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2250,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2263,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2338,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  },
  {
    music_id: 2342,
    start: 20260827,
    charts: {
      nov: { price: 4294967294 },
      adv: { price: 4294967294 },
      exh: { price: 4294967294 },
      mxm: { price: 4294967294 }
    }
  }
]

export const GAMEOVER_CHARA7 = {
  l: [
    {version: 20260602, str: 'chara01/go_ikuto'}, 
    {version: 20260602, str: 'chara01/go_konoha'}, 
    {version: 20260602, str: 'chara01/go_mitsuruco'}, 
    {version: 20260602, str: 'chara01/go_nemurun'}, 
    {version: 20260602, str: 'chara01/go_rasis_ver07'}, 
    {version: 20260602, str: 'chara01/go_satan'}, 
    {version: 20260602, str: 'chara01/go_tsumabuki_ver07'}
  ],
  r: [
    {version: 20260602, str: 'chara02/go_atsushi'}, 
    {version: 20260602, str: 'chara02/go_grace_ver07'}, 
    {version: 20260602, str: 'chara02/go_haelequin'}, 
    {version: 20260602, str: 'chara02/go_kureha'}, 
    {version: 20260602, str: 'chara02/go_tama'}, 
    {version: 20260630, str: 'chara02/go_gorilla'}
  ],
  m: [
    {version: 20260602, str: 'chara03/go_cawoashi'}, 
    {version: 20260602, str: 'chara03/go_iruyoru'}, 
    {version: 20260630, str: 'chara03/go_neno_ver06'}
  ]
}

export const GAMEOVER_IFS = [
  { version: 20251224, str: "base:ver07/game_over_2025nabla.ifs@2025nabla thank:- info_win:info_win" },
  { version: 20260804, str: "base:ver07/game_over_2026vn.ifs@2026_vn_01 thank:- info_win:info_win" },
  { version: 20260804, str: "base:ver07/game_over_2026vn.ifs@2026_vn_02 thank:- info_win:info_win" },
  { version: 20260804, str: "base:ver07/game_over_2026vn.ifs@2026_vn_03 thank:- info_win:info_win" }
];

export const QUIZ7 = [
  {
    id: 1,
    text: "[sz:25]クイズに正解するとクイズスタンプボーナスがさらに進みやすくなるぞ!",
    list: [
      [
        {
          text: {
            lines: [
              { parts: [{ text: "キャラクター 「ボルテナイザー・マキシマ」の", wait: 0 }] },
              { parts: [{ text: "ボルテ学園高等部での担当科目は", wait: 1000 }, { text: "体育である", wait: 0 }] },  
            ]
          },
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "キャラクター 「ボルテナイザー・マキシマ」の", wait: 0 }] },
              { parts: [{ text: "ボルテ学園高等部での担当科目は", wait: 1000 }, { text: "英語である", wait: 0 }] },  
            ]
          },
          body: {
            type: 'yesno',
            correct: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "ネメシスクルー『レイシス』のCV担当は", wait: 1000 }] },
              { parts: [{ text: "石橋桃である。", wait: 0 }] },  
            ]
          },
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "ネメシスクルー『グレイス』のCV担当は", wait: 1000 }] },
              { parts: [{ text: "茅野愛衣である。", wait: 0 }] },  
            ]
          },
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "楽曲プレー中", wait: 0 }] },
              { parts: [{ text: "エフェクトラインが流れてきた際に操作するのは", wait: 1000 }] },
              { parts: [{ text: "BTボタンである", wait: 0 }] },
            ]
          },
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "BEMANI PRO LEAGUE -SEASON5-", wait: 0 }] },
              { parts: [{ text: "オリジナル楽曲コンテストの最優秀楽曲は", wait: 1000 }] },
              { parts: [{ text: "「NEMSYS ARENA World Hexathlon」 である。", wait: 0 }] },
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "BEMANI PRO LEAGUE -SEASON2-", wait: 0 }] },
              { parts: [{ text: "オリジナル楽曲コンテストの最優秀楽曲は", wait: 1000 }] },
              { parts: [{ text: "「NEMSYS ARENA World Hexathlon」 である。", wait: 0 }] },
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "ネメシスクルー 『つまぶき』のCV担当は", wait: 1000 }] },
              { parts: [{ text: "伊藤節生である。", wait: 0 }] },  
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』にて", wait: 0 }] },
              { parts: [{ text: "アピールパーツジェネレーターを利用する際に", wait: 0 }] },
              { parts: [{ text: "消費するものは", wait: 1000 }, { text: "BLOCKである", wait: 0 }] },  
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "ゲームモード「PREMIUM TIME」では", wait: 0 }] },
              { parts: [{ text: "30分間の間、自由に遊ぶ事ができる", wait: 0 }] },
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "BEMANI PRO LEAGUE -SEASON5-", wait: 0 }] },
              { parts: [{ text: "オリジナル楽曲コンテストの最優秀楽曲は", wait: 1000 }] },
              { parts: [{ text: "「SuddeИDeath」 である。", wait: 0 }] },
            ]
          },
          music: 0,
          body: {
            type: 'yesno',
            correct: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "楽曲「Joyeuse」の", wait: 0 }] },
              { parts: [{ text: "VIVID譜面のレベルは21である。", wait: 0 }] }
            ]
          },
          music: { id: 247 },
          body: {
            type: 'yesno',
            correct: 0
          }
        }
      ],
      [
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』において", wait: 0 }] },
              { parts: [{ text: "オブジェクトを全てCRITICAL判定以上で", wait: 0 }] }, 
              { parts: [{ text: "捌く事を何と呼ぶ?", wait: 0 }] },  
            ]
          },
          body: {
            type: 'selection',
            texts: [ "ALL CRITICAL", "ALL JUSTICE", "PERFECT ULTIMATE CHAIN", "EXCELLENT CHAIN" ],
            answer: 2
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "SOUND VOLTEXシリーズ第4作目の", wait: 0 }] },
              { parts: [{ text: "正しいサブタイトルはどれ?", wait: 0 }] },
            ]
          },
          body: {
            type: 'selection',
            texts: [ "HEAVENLY HEAVEN", "HEAVENLY HAVEN", "HAVENLY HEAVEN", "HAVENLY HAVEN" ],
            answer: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX III GRAVITY WARS』 の", wait: 0 }] },
              { parts: [{ text: "ストーリーイベントにおいて", wait: 0 }] },
              { parts: [{ text: "「ライオット・デストルドー」 が", wait: 0 }] },
              { parts: [{ text: "登場するミッションのタイトルはどれか?", wait: 0 }] },
            ]
          },
          body: {
            type: "selection",
            texts: [ "東の隠密", "西の戦乙女", "南の破壊者", "北の稀人" ],
            answer: 2
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』のスコアグレードで", wait: 0 }] },
              { parts: [{ text: "最も良いものはどれ?", wait: 0 }] },
            ]
          },
          body: {
            type: "selection",
            texts: [ "AAA", "S", "SS", "SSS" ],
            answer: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』において", wait: 0 }] },
              { parts: [{ text: "オブジェクトを全てNEAR判定以上で", wait: 0 }] },
              { parts: [{ text: "捌く事を何と呼ぶ?", wait: 0 }] },
            ]
          },
          body: {
            type: "selection",
            texts: [ "ULTIMATE CHAIN", "CONNECT ALL", "FULL COMBO", "FULL RECALL" ],
            answer: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』では", wait: 0 }] },
              { parts: [{ text: "楽曲クリアの事を何と呼ぶ?", wait: 0 }] }
            ]
          },
          body: {
            type: "selection",
            texts: [ "MUSIC CLEARED", "TRACK COMPLETE", "EFFECT COMPLETE", "TASK COMPLETE" ],
            answer: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『SOUND VOLTEX ▽』における", wait: 0 }] },
              { parts: [{ text: "オブジェクトの流れる速度を調整する", wait: 0 }] },
              { parts: [{ text: "機xの名前はどれ?", wait: 0 }] } // having issues with '能' so i temporarily replaced it with an 'x'
            ]
          },
          body: {
            type: "selection",
            texts: [ "ハイスピード", "レーンスピード", "フローティングスピード", "スクロールスピード" ],
            answer: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "楽曲「Joyeuse」の", wait: 0 }] },
              { parts: [{ text: "VIVID譜面の初登場時の正しいレベルはどれ?", wait: 0 }] }
            ]
          },
          music: { id: 247 },
          body: {
            type: "selection",
            texts: [ "18", "19", "20", "21" ],
            answer: 0
          }
        }
      ],
      [
        {
          text: {
            lines: [
              { parts: [{ text: "キャラクター「レイシス」が映っている", wait: 0 }] },
              { parts: [{ text: "ジャケットはどのジャケット?", wait: 0 }] }
            ]
          },
          music: 0,
          body: {
              type: "jacket",
              musics: [ { id: 124, diff: 0 }, { id: 123, diff: 0 }, { id: 125, diff: 0 }, { id: 126, diff: 0 }],
              answer: 1
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『The 8th KONAMI Arcade Championship』", wait: 0 }] },
              { parts: [{ text: "の決勝でお披露目された最優秀楽曲はどれ?", wait: 0 }] }
            ]
          },
          music: 0,
          body: {
              type: "jacket",
              musics: [ { id: 366, diff: 2 }, { id: 1036, diff: 4 }, { id: 1362, diff: 4 }, { id: 1766, diff: 4 }],
              answer: 2
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『The 10th KONAMI Arcade Championship』", wait: 0 }] },
              { parts: [{ text: "の決勝でお披露目された最優秀楽曲はどれ?", wait: 0 }] }
            ]
          },
          music: 0,
          body: {
              type: "jacket",
              musics: [ { id: 366, diff: 2 }, { id: 1036, diff: 4 }, { id: 1362, diff: 4 }, { id: 1766, diff: 4 }],
              answer: 3
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "『The 9th KONAMI Arcade Championship』", wait: 0 }] },
              { parts: [{ text: "の決勝でお披露目された最優秀楽曲はどれ?", wait: 0 }] }
            ]
          },
          music: 0,
          body: {
              type: "jacket",
              musics: [ { id: 1580, diff: 4 }, { id: 1766, diff: 4 }, { id: 1767, diff: 4 }, { id: 2085, diff: 4 }],
              answer: 0
          }
        },
        {
          text: {
            lines: [
              { parts: [{ text: "KONAMI Arcade Championship 2012』", wait: 0 }] },
              { parts: [{ text: "の決勝でお披露目された最優秀楽曲はどれ?", wait: 0 }] }
            ]
          },
          music: 0,
          body: {
              type: "jacket",
              musics: [ { id: 126, diff: 4 }, { id: 636, diff: 3 }, { id: 791, diff: 3 }, { id: 1185, diff: 4 }],
              answer: 0
          }
        }
      ]
    ]
  }
]
