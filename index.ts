import { convcardnumber, eventLog } from "./handlers/common";
import { usergamedata } from "./handlers/usergamedata";
import { usergamedata_recv } from "./handlers/usergamedata_recv";
import { usergamedata_send } from "./handlers/usergamedata_send";
import { musicdataload, playerdatanew, playerdatasave, playerdataload, 
          rivaldataload, ghostdataload, mergeddataload, taboowordcheck, minidump
} from "./handlers/ddrworld";
import { CommonOffset, OptionOffset, Profile } from "./models/profile";
import { ProfileWorld, CustomizeWorld, LeagueWorld, LeagueResultWorld, RivalWorld } from "./models/ddrworld";
import { SONGS_WORLD, SONGS_OVERRIDE_WORLD, LEAGUE_WORLD } from "./data/world"

export function register() {
  R.GameCode("MDX");

  R.Unhandled(undefined);

  R.Config("save_option", {
    name: "Save option",
    desc: "Gets the previously set options as they are.",
    default: true,
    type: "boolean"
  });
  R.Config("song_unlock", {
    name: "Unlock all songs",
    desc: "Still requires musicdb.xml to get the song ids.",
    default: true,
    type: "boolean"
  });
  R.Config("world_league", {
    name: "WORLD LEAGUE",
    default: false,
    type: "boolean"
  })

  R.DataFile('./webui/uploads/mdb_limited.xml', {name: 'musicdb.xml for musicdata_load', desc: 'musicdb.xml file to use for importing unlock and difficulty level info. (If not using modified musicdb, I advice using the musicdb file from DDR A3 2024040200.)', accept: 'text/xml, .xml'});
  R.DataFile('./webui/uploads/mdb_title.xml', {name: 'musicdb.xml for WebUI', desc: 'musicdb.xml file to retrieve song titles from, for use in WebUI. Keep this blank if you want to use the same file as above. (I advice using the latest DDR WORLD musicdb.)', accept: 'text/xml, .xml'});
  R.DataFile('./webui/uploads/coursedb.xml', {name: 'coursedb.xml', desc: 'Required to enable DAN RANK courses', accept: 'text/xml, .xml'});
  
  const RoutePlayerData = (method: string, handler: EPR | boolean) => {
    R.Route(`playerdata.${method}`, handler);
  };

  const RoutePlayData = (method: string, handler: EPR | boolean) => {
    R.Route(`playdata_3.${method}`, handler);
  };

  const WordCheck = (method: string, handler: EPR | boolean) => {
    R.Route(`wordcheck_3.${method}`, handler);
  };

  const RouteSystem = (method: string, handler: EPR | boolean) => {
    R.Route(`system.${method}`, handler);
    R.Route(`system_3.${method}`, handler);
  };

  const RouteEventLog = (method: string, handler: EPR | boolean) => {
    R.Route(`eventlog.${method}`, handler);
    R.Route(`eventlog_3.${method}`, handler);
  };

  RoutePlayerData('usergamedata_advanced', usergamedata);
  RoutePlayerData('usergamedata_recv', usergamedata_recv);
  RoutePlayerData('usergamedata_send', usergamedata_send);
  RoutePlayData('musicdata_load', musicdataload);
  RoutePlayData('playerdata_new', playerdatanew);
  RoutePlayData('playerdata_load', playerdataload);
  RoutePlayData('playerdata_save', playerdatasave);
  RoutePlayData('rivaldata_load', rivaldataload);
  RoutePlayData('ghostdata_load', ghostdataload);
  RoutePlayData('mergeddata_load', mergeddataload);
  RouteSystem("convcardnumber", convcardnumber);
  RouteSystem("minidump", minidump);
  RouteEventLog("write", eventLog);
  WordCheck('tabooword_check', taboowordcheck);

  R.WebUIEvent("updateName", async ({ refid, name }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.COMMON.strdata.split(",");
      strdata[CommonOffset.NAME] = name;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.COMMON.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateWeight", async ({ refid, weight }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.COMMON.strdata.split(",");
      strdata[CommonOffset.WEIGHT] = weight;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.COMMON.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateDisplayCalories", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.COMMON.strdata.split(",");
      strdata[CommonOffset.WEIGHT_DISPLAY] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.COMMON.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateArrowSkin", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.OPTION.strdata.split(",");
      strdata[OptionOffset.ARROW_SKIN] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.OPTION.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateGuideline", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.OPTION.strdata.split(",");
      strdata[OptionOffset.GUIDELINE] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.OPTION.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateFilter", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.OPTION.strdata.split(",");
      strdata[OptionOffset.FILTER] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.OPTION.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateJudgmentPriority", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.OPTION.strdata.split(",");
      strdata[OptionOffset.COMBO_POSITION] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.OPTION.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateDisplayTiming", async ({ refid, selected }) => {
    let strdata: Profile | string[] = await DB.FindOne<Profile>(refid, { collection: "profile" });

    if (strdata) {
      strdata = strdata.usergamedata.OPTION.strdata.split(",");
      strdata[OptionOffset.FAST_SLOW] = selected;
      await DB.Update<Profile>(refid, { collection: "profile" }, {
        $set: {
          "usergamedata.OPTION.strdata": strdata.join(",")
        }
      });
    }
  });

  R.WebUIEvent("updateName3", async ({ refid, name }) => {
    await DB.Update<ProfileWorld>(refid, { collection: "profile3" }, {
      $set: {
        dancerName: name
      }
    });
  });

  R.WebUIEvent("updateWeight3", async ({ refid, weight }) => {
    await DB.Update<ProfileWorld>(refid, { collection: "profile3" }, {
      $set: {
        weight: weight
      }
    });
  });

  R.WebUIEvent("updateDisplayCalories3", async ({ refid, selected }) => {
    await DB.Update<ProfileWorld>(refid, { collection: "profile3" }, {
      $set: {
        isDispWeight: selected
      }
    });
  });

  R.WebUIEvent("updatePlatinum", async ({ refid, selected, currentSub }) => {
    await DB.Update<ProfileWorld>(refid, { collection: "profile3" }, {
      $set: {
        subscribed: selected,
        subscribePopupEnable: selected && selected !== currentSub,
        subscribePopupDisable: !selected && selected !== currentSub
      }
    });
  });

  R.WebUIEvent("playerCustomize", async ({ refid, selected }) => {
    for(const sel of selected) {
      await DB.Upsert<CustomizeWorld>(refid, { collection: "customize3", category: sel[0], pattern: sel[2] }, { 
        $set: { 
          key: sel[1],
          ...(sel[1] === 9999 && {
            random: sel[3]
          })
        }
      });
    }
  });

  R.WebUIEvent("addRival", async (data: any, send: WebUISend) => {
    const ddrCode = parseInt(data?.ddrCode) ?? ''
    if(!ddrCode) return send.json({success: false, alert: "Enter a DDR code."})
    if(await DB.Count<RivalWorld>(data.refid, {collection: "rival3"}) >= 10) return send.json({success: false, alert: "Rival list is full."})
    if(await DB.Count<RivalWorld>(data.refid, {collection: "rival3", ddrCode}) > 0) return send.json({success: false, alert: "Profile already registered as rival."})
    const search = await DB.FindOne<ProfileWorld>(null, {collection: "profile3", ddrCode})
    if(!search) return send.json({success: false, alert: "Dancer not found."})
    else if(search['__refid'] === data.refid) return send.json({success: false, alert: "You can't add yourself as rival."})
    await DB.Insert<RivalWorld>(data.refid, {collection: "rival3", slot: 0, rivalCode: ddrCode})
    send.json({
      success: true,
      alert: 'Success',
      search
    })
  })

  R.WebUIEvent("deleteRival", async (data: any, send: WebUISend) => {
    const ddrCode = parseInt(data?.ddrCode) ?? ''
    if(!ddrCode) return send.json({success: false, alert: "No DDR code."})
    await DB.Remove<RivalWorld>(data.refid, {collection: "rival3", rivalCode: ddrCode})
    send.json({
      success: true,
      alert: 'Rival removed.'
    })
  })

  R.WebUIEvent("updateRivalSlot", async (data: any, send: WebUISend) => {
    const ddrCode = parseInt(data.ddrCode)
    if(ddrCode === 0) {
      await DB.Update<RivalWorld>(data.refid, {collection: "rival3", slot: data.slot}, {$set: {slot: 0}})
    } else {
      await DB.Update<RivalWorld>(data.refid, {collection: "rival3", rivalCode: ddrCode}, {$set: {slot: data.slot}})
    }
    send.json({
      success: true
    })
  })

  R.WebUIEvent("getMDB", async (data: {}, send: WebUISend) => {
    let mdbData = []

    if(IO.Exists('webui/uploads/mdb_limited.xml')) {
      let mdbLim = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_limited.xml'), "utf8"), false)
      
      mdbLim['mdb']['music'].forEach(music => {
        if(SONGS_WORLD.concat(SONGS_OVERRIDE_WORLD).findIndex(so => so.mcode === $(music).number('mcode')) < 0) {
          mdbData.push({
            mcode: $(music).number('mcode'),
            title: $(music).str('title'),
            diffLv: $(music).numbers('diffLv'),
            series: $(music).number('series')
          })
        }
      })
      let mdbTitle = (!IO.Exists('webui/uploads/mdb_title.xml')) ? mdbLim : U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_title.xml'), "utf8"), false)
      SONGS_WORLD.concat(SONGS_OVERRIDE_WORLD).forEach(sw => {
        let musicInfo = mdbTitle['mdb']['music'].find(m => $(m).number('mcode') === sw.mcode)
        let songTitle = 'ID ' + sw.mcode
        let series = 0
        if(musicInfo) {
          songTitle = $(musicInfo).str('title')
          series = $(musicInfo).number('series')
        }
        mdbData.push({
          mcode: sw.mcode,
          title: songTitle,
          diffLv: sw.diffLv,
          series: series
        })
      })
    } 
    send.json({mdb: mdbData})
  })

  R.WebUIEvent("getCDB", async (data: {}, send: WebUISend) => {
    let cdbData = []

    if(IO.Exists('webui/uploads/coursedb.xml') && IO.Exists('webui/uploads/mdb_title.xml')) {
      let cdb = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/coursedb.xml'), "utf8"), false)
      let mdbT = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_title.xml'), "utf8"), false)
      
      cdb['mdb']['course'].forEach(course => {
        cdbData.push({
          mcode: $(course).number('mcode'),
          basename: $(course).str('basename'),
          grade: $(course).number('grade'),
          diffLv: $(course).number('diffLv'),
          music: $(course).elements('music').map(m => ({
            title: $(mdbT['mdb']['music'].find(mu => $(mu).number('mcode') === m.number('mcode'))).str('title'),
            difficulty: m.numbers('difficulty')[4]
          }))
        })
      })
    } 
    send.json({cdbData})
  })
}

async function updateWorldLeague() {
  // dec 2026 - remove league data with no id (dumbass)
  await DB.Remove<LeagueWorld>(null, {collection: 'league3', id: { $exists: false } })
  
  for(const league of LEAGUE_WORLD) {
    for(const leagueClass of [1,2,3]) {
      let curLeagueRes = await DB.FindOne<LeagueResultWorld>({collection: 'leagueresult3', id: league.id, class: leagueClass })
      let ended = (curLeagueRes) ? curLeagueRes.ended : false
      if(!ended) {
        let leagueAll = await DB.Find<LeagueWorld>(null, { collection: 'league3', id: league.id, class: leagueClass })
        let joinNum = leagueAll.length
        let promoteScore = 0
        let promoteRank = 0
        let demoteScore = 0
        let demoteRank = 0
        let leagueSorted = leagueAll.sort((a, b) => b.score - a.score)
        let leagueScores = leagueSorted.map(a => a.score)
        let topScore = 0
        if(leagueScores[0] > 0) {
          topScore = leagueScores[0]
          if(leagueClass === 1) {
            promoteScore = Math.round(leagueScores[0] / 2)
            leagueScores = leagueScores.concat([promoteScore]).sort((a, b) => b - a)
            promoteRank = leagueScores.findIndex(s => s === promoteScore) + 1
            joinNum += ((joinNum < 2) ? 2 : 1)
          } else if(leagueClass === 2) {
            promoteScore = Math.round(leagueScores[0] - (leagueScores[0] - (85 / 100 * leagueScores[0])))
            demoteScore = Math.round(leagueScores[0] - (leagueScores[0] - (35 / 100 * leagueScores[0])))
            leagueScores = leagueScores.concat([promoteScore, demoteScore]).sort((a, b) => b - a)
            promoteRank = leagueScores.findIndex(s => s === promoteScore) + 1
            demoteRank = leagueScores.findIndex(s => s === demoteScore) + 1
            joinNum += 2
          } else if(leagueClass === 3) {
            demoteScore = Math.round(leagueScores[0] - (leagueScores[0] - (85 / 100 * leagueScores[0])))
            leagueScores = leagueScores.concat([demoteScore]).sort((a, b) => b - a)
            demoteRank = leagueScores.findIndex(s => s === demoteScore) + 1
            joinNum += ((joinNum < 2) ? 2 : 1)
          }
        }

        await DB.Upsert<LeagueResultWorld>({collection: 'leagueresult3', id: league.id, class: leagueClass }, 
        {
          $set: {
            promoteRank: promoteRank,
            promoteScore: promoteScore,
            demoteRank: demoteRank,
            demoteScore: demoteScore,
            topScore: topScore,
            joinNum: joinNum,
            ended: BigInt(Date.now()) >= league.summary
          }
        })

        // console.log("       class " + leagueClass)
        // console.log("promoteScore " + promoteScore)
        // console.log(" promoteRank " + promoteRank)
        // console.log(" demoteScore " + demoteScore)
        // console.log("  demoteRank " + demoteRank)
        // console.log("     joinNum " + joinNum)
        // console.log("")

        for(const lctr in leagueSorted) {
          await DB.Upsert<LeagueWorld>(leagueSorted[lctr]['__refid'], { collection: 'league3', id: league.id, class: leagueClass }, {$set: { rankNum: parseInt(lctr)+1 }})
          // console.log(leagueSorted[lctr]['__refid'] + ": " + (parseInt(lctr)+1) + " " + leagueSorted[lctr]['score'])
        }
      }
      else break
    }
  }
}

// List missing songs in SONGS_WORLD/SONGS_OVERRIDE_WORLD
async function checkMissingSongs() {
  const excl = [38269, 38440]
  const worldIds = SONGS_WORLD.map(m => m.mcode)
  const mdb = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_title.xml'), "utf8"), false)
  const mFilt = mdb['mdb']['music'].filter(m => $(m).number('series') === 21)

  const worldOverrides = SONGS_OVERRIDE_WORLD.map(m => m.mcode)
  const mdba3 = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_limited.xml'), "utf8"), false)
  const ma3Filt = mdb['mdb']['music'].filter(m => $(m).number('series') < 21)

  console.log('missing songs: ')
  for(const m of mFilt) {
    const mcode = $(m).number('mcode')
    if(!worldIds.includes(mcode) && !excl.includes(mcode)) console.log(mcode + " - " + $(m).str('title'))
  }
  console.log()
  console.log('new challenge charts')
  for(const a3info of mdba3['mdb']['music']) {
    const mcode = $(a3info).number('mcode')
    const m = ma3Filt.find(ma3 => $(ma3).number('mcode') === mcode)
    if(!m) continue
    if($(a3info).numbers('diffLv')[4] === 0 && $(m).numbers('limited_ary')[4] != -1 && !worldOverrides.includes(mcode)) console.log(mcode + " - " + $(m).str('title'))
  }
}

updateWorldLeague()
setInterval(updateWorldLeague, 60000)

// checkMissingSongs()
