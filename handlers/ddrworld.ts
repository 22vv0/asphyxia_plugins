import { Profile } from "../models/profile";
import { ProfileWorld, ScoreWorld, ScoreLog, EventWorld, GhostWorld, RivalWorld, HiScoreWorld, LeagueWorld, LeagueResultWorld, CustomizeWorld, GalaxyBrave } from "../models/ddrworld";
import { SONGS_WORLD, SONGS_OVERRIDE_WORLD, EVENTS_WORLD, EVENTS_GUEST_WORLD, LEAGUE_WORLD, LEAGUE_SEASON, LEAGUE_GOLD_BORDER_MCODE, GALAXY_BRAVE, DAN_COURSES_WORLD } from "../data/world";

function getLastGhostId(ghost: any) {
  let ghostFiltered = ghost.filter(a => (a.ghostId !== undefined))
  if(ghostFiltered.length > 0) return ghostFiltered.sort((a, b) => b.ghostId - a.ghostId)[0].ghostId
  else return 0
}

async function saveScores(refid: string, hiScoreInfo: any, songId: number, style: number, difficulty: number, rank: number, clearKind: number, score: number, exScore: number, maxCombo: number, flareForce: number, ghostSize: number, ghost: string) {
  let stepScore = await DB.FindOne<ScoreWorld>(refid, {collection: "score3", songId: songId, style: style, difficulty: difficulty})
  let ghostData = await DB.Find<GhostWorld>(null, {collection: "ghost3"})
  let lastGhostId = getLastGhostId(ghostData)
  let hiScoreCheck = score
  let ghostId = 0
  if(lastGhostId === 0) {
    ghostId = 1
  } else ghostId = lastGhostId += 1

  // Save score + ghost data
  await DB.Insert<ScoreLog>(refid, {
    collection: "scorelog",
    songId,
    style,
    difficulty,
    ghostId,
    rank,
    clearKind,
    score,
    exScore,
    maxCombo,
    flareForce
  });

  await DB.Insert<GhostWorld>(refid, {
    collection: "ghost3",
    ghostId,
    ghostSize,
    ghost
  });

  // Save PB score
  if(stepScore) {
    rank = (rank < stepScore.rank) ? rank : stepScore.rank;
    clearKind = (clearKind > stepScore.clearKind) ? clearKind : stepScore.clearKind;
    score = (score > stepScore.score) ? score : stepScore.score;
    exScore = (exScore > stepScore.exScore) ? exScore : stepScore.exScore;
    maxCombo = (maxCombo > stepScore.maxCombo) ? maxCombo : stepScore.maxCombo;
    flareForce = (flareForce > stepScore.flareForce) ? flareForce : stepScore.flareForce;
  }

  await DB.Upsert<ScoreWorld>(refid, {
    collection: "score3",
    songId,
    style,
    difficulty
    }, {
      $set: {
        ghostId,
        rank,
        clearKind,
        score,
        exScore,
        maxCombo,
        flareForce
      }
  });

  if(DAN_COURSES_WORLD.includes(songId)) return 0;

  let slot = 0
  let country = hiScoreInfo.country
  let region = hiScoreInfo.region
  let customerCode = hiScoreInfo.customerCode
  let companyCode = hiScoreInfo.companyCode
  let locationId = hiScoreInfo.locationId
  let pcbid = hiScoreInfo.pcbid
  let dancerName = hiScoreInfo.dancerName

  // Hiscore cleanup - save new PB ghostId instead of overwriting existing ghostData
  let hiScoreWorld1 = await DB.FindOne<HiScoreWorld>(null, {collection: 'hiscore3', slot: 1, songId: songId, style: style, difficulty: difficulty})
  if(!hiScoreWorld1 || hiScoreCheck >= hiScoreWorld1.score) {
    await DB.Upsert<HiScoreWorld>(refid, {collection: "hiscore3", slot: 1, songId, style, difficulty}, { $set: { country, region, customerCode, companyCode, locationId, pcbid, dancerName, score: hiScoreCheck, rank, clearKind, ghostId }});
  }

  let hiScoreArea1 = await DB.FindOne<HiScoreWorld>(null, {collection: 'hiscore3', slot: 2, locationId: locationId, songId: songId, style: style, difficulty: difficulty})
  if(!hiScoreArea1 || hiScoreCheck >= hiScoreArea1.score) {
    await DB.Upsert<HiScoreWorld>(refid, {collection: "hiscore3", slot: 2, locationId, songId, style, difficulty}, { $set: { country, region, customerCode, companyCode, pcbid, dancerName, score: hiScoreCheck, rank, clearKind, ghostId }});
  }

  let hiScoreMachine1 = await DB.FindOne<HiScoreWorld>(null, {collection: 'hiscore3', slot: 3, locationId: locationId, pcbid: pcbid, songId: songId, style: style, difficulty: difficulty})
  if(!hiScoreMachine1 || hiScoreCheck >= hiScoreMachine1.score) {
    await DB.Upsert<HiScoreWorld>(refid, {collection: "hiscore3", slot: 3, locationId, pcbid, songId, style, difficulty}, { $set: { country, region, customerCode, companyCode, dancerName, score: hiScoreCheck, rank, clearKind, ghostId }});
  }
}

export const playerdatanew: EPR = async (info, data, send) => {
  const refid = $(data).str("data.refid");
  let ddrCode = _.random(1, 99999999)
  await DB.Upsert<ProfileWorld>(refid, { collection: "profile3" }, {
    collection: "profile3",
    ddrCode: ddrCode
  })
  return send.object({
    result: K.ITEM("s32", 0),
    refid: K.ITEM("str", refid),
    ddrcode: K.ITEM("s32", ddrCode),
    istakeover: K.ITEM('bool', false)
  })
}

export const playerdatasave: EPR = async (info, data, send) => {
  const refid = $(data).str("data.refid");
  if(!refid.startsWith("X000")) {
    if($(data).number("data.savekind") === 1) {
      await DB.Upsert<ProfileWorld>(refid, { collection: "profile3" }, {
        collection: "profile3",
        
        ddrCode: $(data).number('data.common.ddrcode'),
        dancerName: $(data).str('data.common.dancername'),
        area: $(data).number('data.common.area'),
        extraStar: $(data).number('data.common.extrastar'),
        playCount: 0,
        weight: 0,
        todayCal: $(data).number('data.common.today_cal'),
        isDispWeight: true,
        prePlayableNum: 0,
        subscribed: $(data).bool('data.common.is_subscribed'),
        subscribePopupEnable: $(data).bool('data.common.popup_subscribe_enable'),
        subscribePopupDisable: $(data).bool('data.common.popup_subscribe_disable'),

        opHispeed: $(data).number('data.option.hispeed'),
        opGauge: $(data).number('data.option.gauge'),
        opFastSlow: $(data).number('data.option.fastslow'),
        opGuideline: $(data).number('data.option.guideline'),
        opStepZone: $(data).number('data.option.stepzone'),
        opTimingDisp: $(data).number('data.option.timing_disp'),
        opVisibility: $(data).number('data.option.visibility'),
        opVisibleTime: $(data).number('data.option.visible_time'),
        opLane: $(data).number('data.option.lane'),
        opLaneHiddenPos: $(data).number('data.option.lane_hiddenpos'),
        opLaneSuddenPos: $(data).number('data.option.lane_suddenpos'),
        opLaneHidSudPos: $(data).number('data.option.lane_hidsudpos'),
        opLaneFilter: $(data).number('data.option.lane_filter'),
        opScrollDirection: $(data).number('data.option.scroll_direction'),
        opScrollMoving: $(data).number('data.option.scroll_moving'),
        opArrowPriority: $(data).number('data.option.arrow_priority'),
        opArrowPlacement: $(data).number('data.option.arrow_placement'),
        opArrowColor: $(data).number('data.option.arrow_color'),
        opArrowDesign: $(data).number('data.option.arrow_design'),
        opCutTiming: $(data).number('data.option.cut_timing'),
        opCutFreeze: $(data).number('data.option.cut_freeze'),
        opCutJump: $(data).number('data.option.cut_jump'),
        opSpeedType: $(data).number('data.option.speed_type'),
        opRealSpeed: $(data).number('data.option.real_speed'),
        opLanePreview: $(data).number('data.option.lane_preview'),
        opComboPriority: $(data).number('data.option.combo_priority'),
        opJudgePriority: $(data).number('data.option.judge_priority'),
        opJudgePosition: $(data).number('data.option.judge_position'),
        opTimingMusic: $(data).number('data.option.timing_music'),
        
        lpMode: $(data).number('data.lastplay.mode'),
        lpFolder: $(data).number('data.lastplay.folder'),
        lpMcode: $(data).number('data.lastplay.mcode'),
        lpStyle: $(data).number('data.lastplay.style'),
        lpDifficulty: $(data).number('data.lastplay.difficulty'),
        lpWindowMain: $(data).number('data.lastplay.window_main'),
        lpWindowSub: $(data).number('data.lastplay.window_sub'),
        lpTarget: $(data).number('data.lastplay.target'),
        lpTabMain: $(data).number('data.lastplay.tab_main'),
        lpTabSub: $(data).number('data.lastplay.tab_sub'),
        lpTabMainGraphType: $(data).number('data.lastplay.tab_main_graph_type'),
        lpTabMainGraphDisp: $(data).number('data.lastplay.tab_main_graph_disp'),
        lpTabSubGraphType: $(data).number('data.lastplay.tab_sub_graph_type'),
        lpTabSubGraphDisp: $(data).number('data.lastplay.tab_sub_graph_disp'),
        
        fsTitle: $(data).number('data.filtersort.title'),
        fsVersion: $(data).number('data.filtersort.version'),
        fsGenre: $(data).number('data.filtersort.genre'),
        fsBpm: $(data).number('data.filtersort.bpm'),
        fsEvent: $(data).number('data.filtersort.event'),
        fsLevel: $(data).number('data.filtersort.level'),
        fsFlareRank: $(data).number('data.filtersort.flare_rank'),
        fsClearRank: $(data).number('data.filtersort.clear_rank'),
        fsFlareSkillTarget: $(data).number('data.filtersort.flare_skill_target'),
        fsRivalFlareSkill: $(data).number('data.filtersort.rival_flare_skill'),
        fsRivalScoreRank: $(data).number('data.filtersort.rival_score_rank'),
        fsSortType: $(data).number('data.filtersort.sort_type'),
        fsOrderType: $(data).number('data.filtersort.order_type'),
        fsQuickmode: $(data).bool('data.filtersort.is_quickmode'),
        fsClearType: $(data).number('data.filtersort.cleartype'),
        fsDifficulty: $(data).number('data.filtersort.difficulty'),
        
        cgTipsBasic: $(data).number('data.checkguide.tips_basic'),
        cgTipsOption: $(data).number('data.checkguide.tips_option'),
        cgTipsEvent: $(data).number('data.checkguide.tips_event'),
        cgTipsGimmick: $(data).number('data.checkguide.tips_gimmick'),
        cgTipsAdvance: $(data).number('data.checkguide.tips_advance'),
        cgGuideScene: $(data).number('data.checkguide.guide_scene')
      })
    }
    else if($(data).number("data.savekind") === 2) {
      let hiScoreInfo = {
        country: $(data).str("data.country"),
        region: $(data).str("data.region"),
        customerCode: $(data).str("data.customercode"),
        companyCode: $(data).str("data.companycode"),
        locationId: $(data).str("data.locationid"),
        pcbid: $(data).str("data.pcbid"),
        dancerName: $(data).str("data.common.dancername")
      }

      let songId = $(data).number("data.result.mcode");
      let style = $(data).number("data.result.style");
      let difficulty = $(data).number("data.result.difficulty");
      let rank = $(data).number("data.result.rank");
      let clearKind = $(data).number("data.result.clearkind");
      let score = $(data).number("data.result.score");
      let exScore = $(data).number("data.result.exscore");
      let maxCombo = $(data).number("data.result.maxcombo");
      let flareForce = $(data).number("data.result.flare_force");
      let ghostSize = $(data).number("data.result.ghostsize");
      let ghost = $(data).str("data.result.ghost");
      if(songId != -1) await saveScores(refid, hiScoreInfo, songId, style, difficulty, rank, clearKind, score, exScore, maxCombo, flareForce, ghostSize, ghost)
    }
    else if($(data).number("data.savekind") === 3) {
      let profile = await DB.FindOne<ProfileWorld>(refid, {collection: "profile3"})
      await DB.Upsert<ProfileWorld>(refid, { collection: "profile3" }, {
        collection: "profile3",
        
        ddrCode: $(data).number('data.common.ddrcode'),
        dancerName: $(data).str('data.common.dancername'),
        area: $(data).number('data.common.area'),
        extraStar: $(data).number('data.common.extrastar'),
        playCount: profile.playCount += 1,
        weight: 0,
        todayCal: $(data).number('data.common.today_cal'),
        isDispWeight: true,
        prePlayableNum: 0,
        subscribed: $(data).bool('data.common.is_subscribed'),
        subscribePopupEnable: false,
        subscribePopupDisable: false,

        opHispeed: $(data).number('data.option.hispeed'),
        opGauge: $(data).number('data.option.gauge'),
        opFastSlow: $(data).number('data.option.fastslow'),
        opGuideline: $(data).number('data.option.guideline'),
        opStepZone: $(data).number('data.option.stepzone'),
        opTimingDisp: $(data).number('data.option.timing_disp'),
        opVisibility: $(data).number('data.option.visibility'),
        opVisibleTime: $(data).number('data.option.visible_time'),
        opLane: $(data).number('data.option.lane'),
        opLaneHiddenPos: $(data).number('data.option.lane_hiddenpos'),
        opLaneSuddenPos: $(data).number('data.option.lane_suddenpos'),
        opLaneHidSudPos: $(data).number('data.option.lane_hidsudpos'),
        opLaneFilter: $(data).number('data.option.lane_filter'),
        opScrollDirection: $(data).number('data.option.scroll_direction'),
        opScrollMoving: $(data).number('data.option.scroll_moving'),
        opArrowPriority: $(data).number('data.option.arrow_priority'),
        opArrowPlacement: $(data).number('data.option.arrow_placement'),
        opArrowColor: $(data).number('data.option.arrow_color'),
        opArrowDesign: $(data).number('data.option.arrow_design'),
        opCutTiming: $(data).number('data.option.cut_timing'),
        opCutFreeze: $(data).number('data.option.cut_freeze'),
        opCutJump: $(data).number('data.option.cut_jump'),
        opSpeedType: $(data).number('data.option.speed_type'),
        opRealSpeed: $(data).number('data.option.real_speed'),
        opLanePreview: $(data).number('data.option.lane_preview'),
        opComboPriority: $(data).number('data.option.combo_priority'),
        opJudgePriority: $(data).number('data.option.judge_priority'),
        opJudgePosition: $(data).number('data.option.judge_position'),
        opTimingMusic: $(data).number('data.option.timing_music'),
        
        lpMode: $(data).number('data.lastplay.mode'),
        lpFolder: $(data).number('data.lastplay.folder'),
        lpMcode: $(data).number('data.lastplay.mcode'),
        lpStyle: $(data).number('data.lastplay.style'),
        lpDifficulty: $(data).number('data.lastplay.difficulty'),
        lpWindowMain: $(data).number('data.lastplay.window_main'),
        lpWindowSub: $(data).number('data.lastplay.window_sub'),
        lpTarget: $(data).number('data.lastplay.target'),
        lpTabMain: $(data).number('data.lastplay.tab_main'),
        lpTabSub: $(data).number('data.lastplay.tab_sub'),
        lpTabMainGraphType: $(data).number('data.lastplay.tab_main_graph_type'),
        lpTabMainGraphDisp: $(data).number('data.lastplay.tab_main_graph_disp'),
        lpTabSubGraphType: $(data).number('data.lastplay.tab_sub_graph_type'),
        lpTabSubGraphDisp: $(data).number('data.lastplay.tab_sub_graph_disp'),
        
        fsTitle: $(data).number('data.filtersort.title'),
        fsVersion: $(data).number('data.filtersort.version'),
        fsGenre: $(data).number('data.filtersort.genre'),
        fsBpm: $(data).number('data.filtersort.bpm'),
        fsEvent: $(data).number('data.filtersort.event'),
        fsLevel: $(data).number('data.filtersort.level'),
        fsFlareRank: $(data).number('data.filtersort.flare_rank'),
        fsClearRank: $(data).number('data.filtersort.clear_rank'),
        fsFlareSkillTarget: $(data).number('data.filtersort.flare_skill_target'),
        fsRivalFlareSkill: $(data).number('data.filtersort.rival_flare_skill'),
        fsRivalScoreRank: $(data).number('data.filtersort.rival_score_rank'),
        fsSortType: $(data).number('data.filtersort.sort_type'),
        fsOrderType: $(data).number('data.filtersort.order_type'),
        fsQuickmode: $(data).bool('data.filtersort.is_quickmode'),
        fsClearType: $(data).number('data.filtersort.cleartype'),
        fsDifficulty: $(data).number('data.filtersort.difficulty'),
        
        cgTipsBasic: $(data).number('data.checkguide.tips_basic'),
        cgTipsOption: $(data).number('data.checkguide.tips_option'),
        cgTipsEvent: $(data).number('data.checkguide.tips_event'),
        cgTipsGimmick: $(data).number('data.checkguide.tips_gimmick'),
        cgTipsAdvance: $(data).number('data.checkguide.tips_advance'),
        cgGuideScene: $(data).number('data.checkguide.guide_scene')
      })

      const scoreData = $(data).elements('data.result')
      if(scoreData) {
        for(const s of scoreData) {
          let songId = s.number("mcode");
          let style = s.number("style");
          let difficulty = s.number("difficulty");
          let rank = s.number("rank");
          let clearKind = s.number("clearkind");
          let score = s.number("score");
          let exScore = s.number("exscore");
          let maxCombo = s.number("maxcombo");
          let flareForce = s.number("flare_force");
          let ghostSize = s.number("ghostsize");
          let ghost = s.str("ghost");

          if(DAN_COURSES_WORLD.includes(songId)) await saveScores(refid, {}, songId, style, difficulty, rank, clearKind, score, exScore, maxCombo, flareForce, ghostSize, ghost)
        }
      }

      let eventData = $(data).elements('data.event')
      if(eventData) {
        for(const e of eventData) {
          let eid = e.number('eventid')
          let eno = e.number('eventno')
          let etype = e.number('eventtype')
          let ctime = e.number('comptime')
          let sdata = e.number('savedata')

          await DB.Upsert<EventWorld>(refid, { collection: "event3", eventId: eid, eventNo: eno, eventType: etype }, {
            collection: "event3", 
            eventId: eid, 
            eventNo: eno, 
            eventType: etype, 
            compTime: ctime, 
            saveData: sdata 
          })
        }
      }

      let leagueData = $(data).element('data.league.current')
      if(leagueData) {
        let leagueId = leagueData.number("league_id")
        let score = leagueData.number("score")
        let playCount = leagueData.number("playcount")
        let leagueExist = await DB.FindOne<LeagueWorld>(refid, {collection: 'league3', id: leagueId})
         
        await DB.Upsert<LeagueWorld>(refid, { collection: "league3", id: leagueId }, {
          $set: {
            class: ((!leagueExist) ? 1 : leagueExist.class),
            score: score,
            playCount: playCount,
            ended: false,
            current: true
          }
        })
      }

      const braveData = $(data).element('data.brave')
      if(braveData) {
        await DB.Upsert<ProfileWorld>(refid, { collection: "profile3" }, {$set: {
          brLastBraveId: braveData.number('last_braveid'),
          brLastWindowBtn: braveData.number('last_window_btn')
        }})

        for(const det of braveData.elements('detail')) {
          // unset last play
          await DB.Update<GalaxyBrave>(refid, { collection: "galaxybrave", braveId: det.number('braveid'), lastPlay: true }, { $set: { lastPlay: false } })
          await DB.Upsert<GalaxyBrave>(refid, { collection: "galaxybrave", braveId: det.number('braveid'), pointer: det.number('pointer') }, {$set: {
            flareForce: det.number('flare_force'),
            breakDifficulty: det.number('break_difficulty'),
            lastPlay: det.bool('is_play'),
          }})
        }
      }

      const danGrade = $(data).element('data.grade')
      if(danGrade) {
        await DB.Upsert<ProfileWorld>(refid, { collection: "profile3" }, {$set: {
          dcLastWindowBtn: danGrade.number('last_window_btn'),
          dcLastMcodeS: danGrade.number('grade_single.last_mcode'),
          dcLastMcodeD: danGrade.number('grade_double.last_mcode')
        }})
      }
    }

    return send.object({
      result: K.ITEM("s32", 0)
    })
  }

  return send.object({
    result: K.ITEM("s32", 1)
  })
};

export const playerdataload: EPR = async (info, data, send) => {
  const refid = $(data).str("data.refid");
  let profile = await DB.FindOne<ProfileWorld>(refid, { collection: "profile3" });

  if (!profile || !profile.dancerName || refid.startsWith("X000"))  {
    return send.object({
      result: K.ITEM("s32", 0),
      refid: K.ITEM("str", refid),
      gamesession: K.ITEM('s64', BigInt(1)),
      servertime: K.ITEM("u64", BigInt(getDate())),
      is_locked: K.ITEM('bool', false),
      common: {
        ddrcode: K.ITEM("s32", profile ? profile.ddrCode : 0),
        dancername: K.ITEM("str", ''),
        is_new: K.ITEM('bool', (!profile || refid.startsWith("X000")) ? true : false),
        is_registering: K.ITEM('bool', (profile && !profile.dancerName) ? true : false),
        is_takeover: K.ITEM('bool', false),
        area: K.ITEM("s32", 0),
        extrastar: K.ITEM("s32", 0),
        playcount: K.ITEM("s32", 0),
        weight: K.ITEM("s32", 0),
        today_cal: K.ITEM("u64", BigInt(0)),
        is_disp_weight: K.ITEM("bool", false),
        pre_playable_num: K.ITEM("s32", 0),
        is_subscribed: K.ITEM("bool", false),
        popup_subscribe_enable: K.ITEM("bool", false),
        popup_subscribe_disable: K.ITEM("bool", false)
      },
      option: {
        hispeed: K.ITEM("s32", 0),
        gauge: K.ITEM("s32", 0),
        fastslow: K.ITEM("s32", 0),
        guideline: K.ITEM("s32", 0),
        stepzone: K.ITEM("s32", 0),
        timing_disp: K.ITEM("s32", 0),
        visibility: K.ITEM("s32", 0),
        visible_time: K.ITEM("s32", 0),
        lane: K.ITEM("s32", 0),
        lane_hiddenpos: K.ITEM("s32", 0),
        lane_suddenpos: K.ITEM("s32", 0),
        lane_hidsudpos: K.ITEM("s32", 0),
        lane_filter: K.ITEM("s32", 0),
        scroll_direction: K.ITEM("s32", 0),
        scroll_moving: K.ITEM("s32", 0),
        arrow_priority: K.ITEM("s32", 0),
        arrow_placement: K.ITEM("s32", 0),
        arrow_color: K.ITEM("s32", 0),
        arrow_design: K.ITEM("s32", 0),
        cut_timing: K.ITEM("s32", 0),
        cut_freeze: K.ITEM("s32", 0),
        cut_jump: K.ITEM("s32", 0),
        real_speed: K.ITEM("s32", 0),
        speed_type: K.ITEM("s32", 0),
        lane_preview: K.ITEM("s32", 0),
        combo_priority: K.ITEM("s32", 0),
        judge_priority: K.ITEM("s32", 0),
        judge_position: K.ITEM("s32", 0),
        timing_music: K.ITEM("s32", 0)
      },
      lastplay: {
        mode: K.ITEM("s32", 0),
        folder: K.ITEM("s32", 0),
        mcode: K.ITEM("s32", 0),
        style: K.ITEM("s32", 0),
        difficulty: K.ITEM("s32", 0),
        window_main: K.ITEM("s32", 0),
        window_sub: K.ITEM("s32", 0),
        target: K.ITEM("s32", 0),
        tab_main: K.ITEM("s32", 0),
        tab_sub: K.ITEM("s32", 0),
        tab_main_graph_type: K.ITEM("s32", 0),
        tab_main_graph_disp: K.ITEM("s32", 0),
        tab_sub_graph_type: K.ITEM("s32", 0),
        tab_sub_graph_disp: K.ITEM("s32", 0)
      },
      filtersort: {
        title: K.ITEM("u64", BigInt(0)),
        version: K.ITEM("u64", BigInt(0)),
        genre: K.ITEM("u64", BigInt(0)),
        bpm: K.ITEM("u64", BigInt(0)),
        event: K.ITEM("u64", BigInt(0)),
        level: K.ITEM("u64", BigInt(0)),
        flare_rank: K.ITEM("u64", BigInt(0)),
        clear_rank: K.ITEM("u64", BigInt(0)),
        flare_skill_target: K.ITEM("u64", BigInt(0)),
        rival_flare_skill: K.ITEM("u64", BigInt(0)),
        rival_score_rank: K.ITEM("u64", BigInt(0)),
        sort_type: K.ITEM("u64", BigInt(0)),
        order_type: K.ITEM("s32", 0),
        is_quickmode: K.ITEM("bool", false),
        cleartype: K.ITEM("u64", BigInt(0)),
        difficulty: K.ITEM("u64", BigInt(0))
      },
      checkguide: {
        tips_basic: K.ITEM("u64", BigInt(0)),
        tips_option: K.ITEM("u64", BigInt(0)),
        tips_event: K.ITEM("u64", BigInt(0)),
        tips_gimmick: K.ITEM("u64", BigInt(0)),
        tips_advance: K.ITEM("u64", BigInt(0)),
        guide_scene: K.ITEM("u64", BigInt(0)),
      },
      rival: [
        {
          slot: K.ITEM("s32", 0),
          rivalcode: K.ITEM("s32", 0)
        }
      ],
      score: [
        {
          mcode: K.ITEM("s32", 0),
          score_single: {
            score_str: K.ITEM("str", "")
          },
          score_double: {
            score_str: K.ITEM("str", "")
          }
        }
      ],
      event: EVENTS_GUEST_WORLD.map(e => ({
        event_str: K.ITEM("str", e.id + "," + e.type + "," + e.no + "," + e.cond + "," + e.rwrd + ",0,0")
      }))
    })
  }
  else {
    // await addGhostId(refid)
    const scores = await DB.Find<ScoreWorld>(refid, { collection: "score3" });
    let scoreFin = []
    if(scores) {
      for(const scoreData of scores) {
        let mcodeIndex = scoreFin.findIndex(x => $(x).number('mcode') === scoreData.songId)
        const playCount = await DB.Count<ScoreLog>(refid, {collection: "scorelog", songId: scoreData.songId, style: scoreData.style, difficulty: scoreData.difficulty })
        if(mcodeIndex < 0) {
          let scr = {}
          scr['mcode'] = K.ITEM('s32', scoreData.songId)
          scr['score_single'] = []
          scr['score_double'] = []
          /*
            difficulty,playcount,grade,clearkind,score,ghostid,flaredisp,flarepoints,exscore
            needs more work, 9 vals
          */
          scr[(scoreData.style === 0) ? 'score_single' : 'score_double'] = [
            {
              score_str: K.ITEM('str', `${scoreData.difficulty},${playCount+1},${scoreData.rank},${scoreData.clearKind},${scoreData.score},${scoreData.ghostId},${scoreData.flareForce},${scoreData.flareForce},${scoreData.exScore}`)
            }
          ]
          scoreFin.push(scr)
          
        } else {
          scoreFin[mcodeIndex][(scoreData.style === 0) ? 'score_single' : 'score_double'].push({
            score_str: K.ITEM('str', `${scoreData.difficulty},${playCount+1},${scoreData.rank},${scoreData.clearKind},${scoreData.score},${scoreData.ghostId},${scoreData.flareForce},${scoreData.flareForce},${scoreData.exScore}`)
          })
        }
      }
    }

    let eventFin = []
    let eventData = await DB.Find<EventWorld>(refid, { collection: "event3"});
    let tempEvent = await loadEventData(eventData, refid)
    for(const e of tempEvent) {
      eventFin.push({
        // id,type,no,condition,reward,comptime,savedata
        event_str: K.ITEM('str', `${e.id},${e.type},${e.no},${e.cond},${e.rwrd},${e.compTime},${e.saveData}`)
      })
    }

    let curLeague = LEAGUE_WORLD.find(lg => lg.id === LEAGUE_SEASON)
    let prevLeague
    let leagueData = {}
    let leagueResult
    let leagueStatus = 0
    
    let rank = 0
    let score = 0
    let resultClass = 0
    let leagueClass = 0
    let playCount = 0
    let ended = false
    let leagueResultPrev
    let lResult = []

    let leagueInfo = await DB.FindOne<LeagueWorld>(refid, {collection: 'league3', current: true})
    if(!leagueInfo) {
      // if current league data has no 'current,' add it -- atp only one league data exists
      await DB.Upsert<LeagueWorld>(refid, {collection: 'league3', id: curLeague.id}, {$set: {
        class: resultClass,
        rankNum: rank,
        score: score,
        playCount: playCount,
        ended: ended,
        current: true
      }})
      leagueInfo = await DB.FindOne<LeagueWorld>(refid, {collection: 'league3', current: true})
    }
    rank = leagueInfo.rankNum
    score = leagueInfo.score
    leagueClass = leagueInfo.class
    playCount = leagueInfo.playCount
    resultClass = leagueInfo.class
    
    if(leagueInfo.id !== curLeague.id) {
      prevLeague = LEAGUE_WORLD.find(lg => lg.id === leagueInfo.id)
      leagueResultPrev = await DB.FindOne<LeagueResultWorld>({ collection: 'leagueresult3', id: leagueInfo.id, class: leagueClass > 0 ? leagueClass : 1 })
      
      if(leagueClass === 1 && leagueInfo.score >= leagueResultPrev.promoteScore) resultClass += 1
      else if(leagueClass === 2) {
        if(leagueInfo.score >= leagueResultPrev.promoteScore) resultClass += 1
        else if(leagueInfo.score < leagueResultPrev.demoteScore) resultClass -= 1
      }
      else if(leagueClass === 3 && leagueInfo.score < leagueResultPrev.demoteScore) resultClass -= 1

      if(!leagueInfo.ended) {
        lResult.push({
          league_id: K.ITEM("s32", prevLeague.id),
          league_name: K.ITEM("str", Buffer.from(prevLeague.name, 'utf8').toString('base64')),
          league_name_eng: K.ITEM("str", Buffer.from(prevLeague.nameEng, 'utf8').toString('base64')),
          starttime: K.ITEM("u64", prevLeague.start),
          endtime: K.ITEM("u64", prevLeague.end),
          summarytime: K.ITEM("u64", prevLeague.summary),
          league_status: K.ITEM("s32", leagueStatus),
          league_class: K.ITEM("s32", leagueClass),
          result_league_class: K.ITEM("s32", resultClass),
          rank: K.ITEM("s32", rank),
          score: K.ITEM("s32", score),
          playcount: K.ITEM("s32", playCount),
          advance_border: K.ITEM("s32", curLeague.advanceBorder[leagueClass > 0 ? leagueClass - 1 : 0]),
          join_num: K.ITEM("s32", leagueResultPrev.joinNum), 
          promote_rank: K.ITEM("s32", leagueResultPrev.promoteRank),
          promote_score: K.ITEM("s32", leagueResultPrev.promoteScore),
          demote_rank: K.ITEM("s32", leagueResultPrev.demoteRank),
          demote_score: K.ITEM("s32", leagueResultPrev.demoteScore)
        })
      }

      rank = 0
      score = 0
      playCount = 0
      await DB.Upsert<LeagueWorld>(refid, {collection: 'league3', id: leagueInfo.id}, 
        {
          $set: {
            class: resultClass,
            current: false
          }
        }
      )
      await DB.Upsert<LeagueWorld>(refid, {collection: 'league3', id: curLeague.id}, 
        {
          $set: {
            class: resultClass,
            rankNum: rank,
            score: score,
            playCount: playCount,
            ended: false,
            current: true
          }
        }
      )
      leagueInfo = await DB.FindOne<LeagueWorld>(refid, {collection: 'league3', id: leagueInfo.id})
      leagueClass = leagueInfo.class
      resultClass = leagueInfo.class
      console.log(JSON.stringify(leagueInfo))
    }
    leagueResult = await DB.FindOne<LeagueResultWorld>({ collection: 'leagueresult3', id: curLeague.id, class: leagueClass > 0 ? leagueClass : 1 })
    if(leagueInfo) {
      if(leagueClass === 1 && leagueInfo.score >= leagueResult.promoteScore) resultClass += 1
      else if(leagueClass === 2) {
        if(leagueInfo.score >= leagueResult.promoteScore) resultClass += 1
        else if(leagueInfo.score < leagueResult.demoteScore) resultClass -= 1
      }
      else if(leagueClass === 3 && leagueInfo.score < leagueResult.demoteScore) resultClass -= 1
      ended = (leagueInfo.ended !== undefined) ? leagueInfo.ended : false
    }

    if(BigInt(Date.now()) >= curLeague.start) leagueStatus = 1 
    if(BigInt(Date.now()) >= curLeague.end) leagueStatus = 2
    if(BigInt(Date.now()) >= curLeague.summary) {
      leagueStatus = 0
      if(leagueInfo && !ended) {
        lResult.push({
          league_id: K.ITEM("s32", curLeague.id),
          league_name: K.ITEM("str", Buffer.from(curLeague.name, 'utf8').toString('base64')),
          league_name_eng: K.ITEM("str", Buffer.from(curLeague.nameEng, 'utf8').toString('base64')),
          starttime: K.ITEM("u64", curLeague.start),
          endtime: K.ITEM("u64", curLeague.end),
          summarytime: K.ITEM("u64", curLeague.summary),
          league_status: K.ITEM("s32", leagueStatus),
          league_class: K.ITEM("s32", leagueClass),
          result_league_class: K.ITEM("s32", resultClass),
          rank: K.ITEM("s32", rank),
          score: K.ITEM("s32", score),
          playcount: K.ITEM("s32", playCount),
          advance_border: K.ITEM("s32", curLeague.advanceBorder[leagueClass > 0 ? leagueClass - 1 : 0]),
          join_num: K.ITEM("s32", leagueResult.joinNum), 
          promote_rank: K.ITEM("s32", leagueResult.promoteRank),
          promote_score: K.ITEM("s32", leagueResult.promoteScore),
          demote_rank: K.ITEM("s32", leagueResult.demoteRank),
          demote_score: K.ITEM("s32", leagueResult.demoteScore)
        })
        await DB.Upsert<LeagueWorld>(refid, {collection: 'league3', id: leagueInfo.id}, {$set: {ended: true}})
      }
    }

    leagueData = {
      league_class: K.ITEM("s32", (BigInt(Date.now()) >= curLeague.summary) ? resultClass : leagueClass),
      current: {
        league_id: K.ITEM("s32", curLeague.id),
        league_name: K.ITEM("str", Buffer.from(curLeague.name, 'utf8').toString('base64')),
        league_name_eng: K.ITEM("str", Buffer.from(curLeague.nameEng, 'utf8').toString('base64')),
        starttime: K.ITEM("u64", curLeague.start),
        endtime: K.ITEM("u64", curLeague.end),
        summarytime: K.ITEM("u64", curLeague.summary),
        league_status: K.ITEM("s32", leagueStatus),
        league_class: K.ITEM("s32", leagueClass === 0 ? leagueClass + 1 : leagueClass),
        result_league_class: K.ITEM("s32", resultClass),
        rank: K.ITEM("s32", rank),
        score: K.ITEM("s32", score),
        playcount: K.ITEM("s32", playCount),
        advance_border: K.ITEM("s32", curLeague.advanceBorder[leagueClass > 0 ? leagueClass - 1 : 0]),
        join_num: K.ITEM("s32", leagueResult.joinNum), 
        promote_rank: K.ITEM("s32", leagueResult.promoteRank),
        promote_score: K.ITEM("s32", leagueResult.promoteScore),
        demote_rank: K.ITEM("s32", leagueResult.demoteRank),
        demote_score: K.ITEM("s32", leagueResult.demoteScore),
        ranking_score: K.ITEM("s32", score)
      },
      result: lResult
    }

    let userCustomize = []
    let customize = await DB.Find<CustomizeWorld>(refid, {collection: 'customize3'})
    const defCustIds = [
      Array.from({ length: 102 }, (_, index) => index + 1).concat([100001, 100002, 100003, 100004, 100005, 100006, 100007]),
      Array.from({ length: 58 }, (_, index) => index + 1),
      Array.from({ length: 51 }, (_, index) => index + 1),
      Array.from({ length: 74 }, (_, index) => index + 1),
      Array.from({ length: 90 }, (_, index) => index + 1),
      Array.from({ length: 87 }, (_, index) => index + 1),
      Array.from({ length: 105 }, (_, index) => index + 1)
    ]

    customize.forEach(cus => {
      const randomCust = cus.random?.length === 0 ? defCustIds[cus.category - 1] : cus.random
      userCustomize.push({
        category: K.ITEM('s32', cus.category),
        key: K.ITEM('s32', (cus.key === 9999) ? randomCust[Math.floor(Math.random() * randomCust.length)] : cus.key),
        pattern: K.ITEM('s32', cus.pattern)
      })
    })

    let galaxyBrave = {
      last_braveid: K.ITEM("s32", profile?.brLastBraveId ?? 1),
      last_window_btn: K.ITEM("s32", profile?.brLastWindowBtn ?? 1),
      detail: []
    }
    let playerBraveData = await DB.Find<GalaxyBrave>(refid, {collection: 'galaxybrave'})
    for(const brave of GALAXY_BRAVE) {
      let lastPlayInd = playerBraveData.findIndex((b) => b.braveId === brave.id && b.lastPlay === true)
      let setDetail = {
        braveid: K.ITEM("s32", brave.id),
        last_pointer: K.ITEM("s32", (lastPlayInd >= 0) ? playerBraveData[lastPlayInd].pointer : 0),
        pointer_ary: []
      }

      for(const trial of brave.trials) {
        let ptrInd = playerBraveData.findIndex((b) => b.braveId === brave.id && b.pointer === trial.pointer)
        setDetail.pointer_ary.push({
          pointer: K.ITEM("s32", trial.pointer),
          pointer_type: K.ITEM("s32", trial.pointerType),
          mcode: K.ITEM("s32", trial.mcode),
          default_flare: K.ITEM("s32", trial.defaultFlare),
          player_flare: K.ITEM("s32", (ptrInd >= 0) ? playerBraveData[ptrInd].flareForce : trial.defaultFlare),
          difficulty_target: K.ARRAY("bool", trial.difficultyTarget),
          difficulty_broken: K.ARRAY("bool", [0,0,0,0,0].fill(1, (trial.pointerType === 3) ? 4 : 0, (ptrInd >= 0) ? playerBraveData[ptrInd].breakDifficulty + 1 : 0))
        })
      }
      galaxyBrave.detail.push(setDetail)
    }

    let grde = {}
    if(IO.Exists('webui/uploads/coursedb.xml')) {
      let cdb = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/coursedb.xml'), "shift_jis"), false)

      grde = {
        last_window_btn: K.ITEM('s32', profile?.dcLastWindowBtn ?? 0),
        grade_single: {
          last_mcode: K.ITEM('s32', profile?.dcLastMcodeS ?? 0), 
          grade_list: cdb.mdb.course.filter(c => ($(c).number('mcode')) < 2000).map(c => ({
            mcode: K.ITEM('s32', $(c).number('mcode')),
            limited: K.ITEM('u8', $(c).number('grade') > 10 ? 2 : 0)
          }))
        },
        grade_double: {
          last_mcode: K.ITEM('s32', profile?.dcLastMcodeD ?? 0),
          grade_list: cdb.mdb.course.filter(c => ($(c).number('mcode')) > 2000).map(c => ({
            mcode: K.ITEM('s32', $(c).number('mcode')),
            limited: K.ITEM('u8', $(c).number('grade') > 10 ? 2 : 0)
          }))
        }
      }
    }

    // test
    if(IO.Exists('data/test.json')) {
      let bufTest = await IO.ReadFile('data/test.json')
      let eventTest = JSON.parse(bufTest.toString())
      for(const ex in eventTest['eventtest']) {
        eventFin.push({ event_str: K.ITEM('str', eventTest['eventtest'][ex]) })
      }
    }

    // add new properties
    if(profile.fsQuickmode === undefined) profile.fsQuickmode = false
    if(profile.subscribed === undefined) profile.subscribed = false
    if(profile.subscribePopupEnable === undefined) profile.subscribePopupEnable = false
    if(profile.subscribePopupDisable === undefined) profile.subscribePopupDisable = false
    if(profile.opSpeedType === undefined) profile.opSpeedType = 0
    if(profile.opRealSpeed === undefined) profile.opRealSpeed = 0
    if(profile.opLanePreview === undefined) profile.opLanePreview = 0
    if(profile.opComboPriority === undefined) profile.opComboPriority = 0
    if(profile.opJudgePriority === undefined) profile.opJudgePriority = 0
    if(profile.opJudgePosition === undefined) profile.opJudgePosition = 0
    if(profile.opTimingMusic === undefined) profile.opTimingMusic = 0
    if(profile.lpTabMainGraphType === undefined) profile.lpTabMainGraphType = 0
    if(profile.lpTabMainGraphDisp === undefined) profile.lpTabMainGraphDisp = 0
    if(profile.lpTabSubGraphType === undefined) profile.lpTabSubGraphType = 0
    if(profile.lpTabSubGraphDisp === undefined) profile.lpTabSubGraphDisp = 0
    if(profile.fsClearType === undefined) profile.fsClearType = 0
    if(profile.fsDifficulty === undefined) profile.fsDifficulty = 0

    const rivals = await DB.Find<RivalWorld>(refid, {collection: 'rival3', slot: {$gt: 0}})

    return send.object({
      result: K.ITEM("s32", 0),
      refid: K.ITEM("str", refid),
      gamesession: K.ITEM('s64', BigInt(1)),
      servertime: K.ITEM("u64", BigInt(getDate())),
      is_locked: K.ITEM('bool', false),
      common: {
        ddrcode: K.ITEM("s32", profile.ddrCode),
        dancername: K.ITEM("str", profile.dancerName),
        is_new: K.ITEM('bool', false),
        is_registering: K.ITEM('bool', false),
        is_takeover: K.ITEM('bool', false),
        area: K.ITEM("s32", profile.area),
        extrastar: K.ITEM("s32", profile.extraStar),
        playcount: K.ITEM("s32", profile.playCount),
        weight: K.ITEM("s32", profile.weight),
        today_cal: K.ITEM("u64", BigInt(profile.todayCal)),
        is_disp_weight: K.ITEM("bool", profile.isDispWeight),
        pre_playable_num: K.ITEM("s32", 1),
        is_subscribed: K.ITEM("bool", profile.subscribed),
        popup_subscribe_enable: K.ITEM("bool", profile.subscribePopupEnable),
        popup_subscribe_disable: K.ITEM("bool", profile.subscribePopupDisable),
      },
      option: {
        hispeed: K.ITEM("s32", profile.opHispeed),
        gauge: K.ITEM("s32", profile.opGauge),
        fastslow: K.ITEM("s32", profile.opFastSlow),
        guideline: K.ITEM("s32", profile.opGuideline),
        stepzone: K.ITEM("s32", profile.opStepZone),
        timing_disp: K.ITEM("s32", profile.opTimingDisp),
        visibility: K.ITEM("s32", profile.opVisibility),
        visible_time: K.ITEM("s32", profile.opVisibleTime),
        lane: K.ITEM("s32", profile.opLane),
        lane_hiddenpos: K.ITEM("s32", profile.opLaneHiddenPos),
        lane_suddenpos: K.ITEM("s32", profile.opLaneSuddenPos),
        lane_hidsudpos: K.ITEM("s32", profile.opLaneHidSudPos),
        lane_filter: K.ITEM("s32", profile.opLaneFilter),
        scroll_direction: K.ITEM("s32", profile.opScrollDirection),
        scroll_moving: K.ITEM("s32", profile.opScrollMoving),
        arrow_priority: K.ITEM("s32", profile.opArrowPriority),
        arrow_placement: K.ITEM("s32", profile.opArrowPlacement),
        arrow_color: K.ITEM("s32", profile.opArrowColor),
        arrow_design: K.ITEM("s32", profile.opArrowDesign),
        cut_timing: K.ITEM("s32", profile.opCutTiming),
        cut_freeze: K.ITEM("s32", profile.opCutFreeze),
        cut_jump: K.ITEM("s32", profile.opCutJump),
        real_speed: K.ITEM("s32", profile.opRealSpeed),
        speed_type: K.ITEM("s32", profile.opSpeedType),
        lane_preview: K.ITEM("s32", profile.opLanePreview),
        combo_priority: K.ITEM("s32", profile.opComboPriority),
        judge_priority: K.ITEM("s32", profile.opJudgePriority),
        judge_position: K.ITEM("s32", profile.opJudgePosition),
        timing_music: K.ITEM("s32", profile.opTimingMusic)
      },
      lastplay: {
        mode: K.ITEM("s32", profile.lpMode),
        folder: K.ITEM("s32", profile.lpFolder),
        mcode: K.ITEM("s32", profile.lpMcode),
        style: K.ITEM("s32", profile.lpStyle),
        difficulty: K.ITEM("s32", profile.lpDifficulty),
        window_main: K.ITEM("s32", profile.lpWindowMain),
        window_sub: K.ITEM("s32", profile.lpWindowSub),
        target: K.ITEM("s32", profile.lpTarget),
        tab_main: K.ITEM("s32", profile.lpTabMain),
        tab_sub: K.ITEM("s32", profile.lpTabSub),
        tab_main_graph_type: K.ITEM("s32", profile.lpTabMainGraphType),
        tab_main_graph_disp: K.ITEM("s32", profile.lpTabMainGraphDisp),
        tab_sub_graph_type: K.ITEM("s32", profile.lpTabSubGraphType),
        tab_sub_graph_disp: K.ITEM("s32", profile.lpTabSubGraphDisp)
      },
      filtersort: {
        title: K.ITEM("u64", BigInt(profile.fsTitle)),
        version: K.ITEM("u64", BigInt(profile.fsVersion)),
        genre: K.ITEM("u64", BigInt(profile.fsGenre)),
        bpm: K.ITEM("u64", BigInt(profile.fsBpm)),
        event: K.ITEM("u64", BigInt(profile.fsEvent)),
        level: K.ITEM("u64", BigInt(profile.fsLevel)),
        flare_rank: K.ITEM("u64", BigInt(profile.fsFlareRank)),
        clear_rank: K.ITEM("u64", BigInt(profile.fsClearRank)),
        flare_skill_target: K.ITEM("u64", BigInt(profile.fsFlareSkillTarget)),
        rival_flare_skill: K.ITEM("u64", BigInt(profile.fsRivalFlareSkill)),
        rival_score_rank: K.ITEM("u64", BigInt(profile.fsRivalScoreRank)),
        sort_type: K.ITEM("u64", BigInt(profile.fsSortType)),
        order_type: K.ITEM("s32", profile.fsOrderType),
        is_quickmode: K.ITEM("bool", profile.fsQuickmode),
        cleartype: K.ITEM("u64", BigInt(profile.fsClearType)),
        difficulty: K.ITEM("u64", BigInt(profile.fsDifficulty))
      },
      checkguide: {
        tips_basic: K.ITEM("u64", BigInt(profile.cgTipsBasic)),
        tips_option: K.ITEM("u64", BigInt(profile.cgTipsOption)),
        tips_event: K.ITEM("u64", BigInt(profile.cgTipsEvent)),
        tips_gimmick: K.ITEM("u64", BigInt(profile.cgTipsGimmick)),
        tips_advance: K.ITEM("u64", BigInt(profile.cgTipsAdvance)),
        guide_scene: K.ITEM("u64", BigInt(profile.cgGuideScene)),
      },
      rival: rivals.map(r => ({
        slot: K.ITEM("s32", r.slot),
        rivalcode: K.ITEM("s32", r.rivalCode)
      })),
      score: scoreFin,
      event: eventFin,
      customize: userCustomize,
      brave: galaxyBrave,
      ...(Object.keys(grde).length > 0 && {
        grade: grde
      }),
      ...(U.GetConfig("world_league") && {
        league: leagueData
      })
    });
  }
};

export const musicdataload: EPR = async (info, data, send) => {
  // I personally use the last A3 db for this, will check for missing songs
  let musicList = []
  if(IO.Exists('webui/uploads/mdb_limited.xml')) { 
    let mdb = U.parseXML(U.DecodeString(await IO.ReadFile('webui/uploads/mdb_limited.xml'), "shift_jis"), false)
    for(const music of mdb['mdb']['music']) {
      let difficultyArr = $(music).numbers('diffLv')
      let limited = ($(music).number('limited')) ? $(music).number('limited') : 0
      let limitedCha = ($(music).number('limited_cha')) ? $(music).number('limited_cha') : 0
      let limitedAry = ($(music).numbers('limited_ary')) ? $(music).numbers('limited_ary') : []

      if($(music).number('series') === 20) {
        limited = 0
        limitedCha = 0
      }

      let overrideIndex = SONGS_OVERRIDE_WORLD.findIndex(s => s.mcode === $(music).number('mcode'))
      if(overrideIndex > -1) {
        limitedAry = (SONGS_OVERRIDE_WORLD[overrideIndex]['limited_ary'] !== [] ? SONGS_OVERRIDE_WORLD[overrideIndex]['limited_ary'] : limitedAry)
        difficultyArr = SONGS_OVERRIDE_WORLD[overrideIndex]['diffLv']
      }
      
      let inLim = limited
      for(const [index, diff] of difficultyArr.entries()) {
        limited = ((index % 5 === 4) && limitedCha) ? limitedCha : inLim
        limited = (limitedAry.length > 0) ? limitedAry[index] : limited
        
        musicList.push({
          music_str: K.ITEM('str', `${$(music).number('mcode')},${((index > 4) ? '1' : '0')},${index % 5},${(U.GetConfig('song_unlock') && limited != -1 ? '0' : limited)},${diff}`)
        })
      }
    }
  }

  for(const music of SONGS_WORLD) {
    let limArr = music.limited_ary
    if(music.mcode === LEAGUE_GOLD_BORDER_MCODE && BigInt(new Date()) >= LEAGUE_WORLD.find(lg => lg.id === LEAGUE_SEASON)['summary']) {
      for(let i in limArr)
        if(limArr[i] === 14) limArr[i] = limArr[i] - 1
    }
    for(const [index, diff] of music.diffLv.entries()) {
      if(limArr[index] != -1) {
        musicList.push({
          music_str: K.ITEM('str', `${music.mcode},${((index > 4) ? '1' : '0')},${index % 5},${(U.GetConfig('song_unlock') && limArr[index] != -1 ? '0' : limArr[index])},${diff}`)
        })
      }
    }
  }

  // test
  if(IO.Exists('data/test.json')) {
    let bufTest = await IO.ReadFile('data/test.json')
    let eventTest = JSON.parse(bufTest.toString())
    for(const ex in eventTest['songstest']) {
      for(const [index, diff] of eventTest['songstest'][ex].diffLv.entries()) {
        if(eventTest['songstest'][ex].limited_ary[index] != -1) {
          musicList.push({
            music_str: K.ITEM('str', `${eventTest['songstest'][ex].mcode},${((index > 4) ? '1' : '0')},${index % 5},${eventTest['songstest'][ex].limited_ary[index]},${diff}`)
          })
        }
      }
    }
  }

  return send.object({
    result: K.ITEM("s32", 0),
    servertime: K.ITEM("u64", BigInt(getDate())),
    music: musicList
  });
};

export const rivaldataload: EPR = async (info, data, send) => {
  const ddrCode = $(data).number("data.ddrcode");
  const loadKind = $(data).number("data.loadkind");
  const country = $(data).str("data.country");
  const region = $(data).str("data.region");
  const customerCode = $(data).str("data.customercode");
  const companyCode = $(data).str("data.companycode");
  const locationId = $(data).str("data.locationid");
  const pcbid = $(data).str("data.pcbid");

  const profiles = await DB.Find<ProfileWorld>(null, {collection: 'profile3'})

  // song id, style, difficulty, idk, dancername, idk, idk, scoredisp, score, ghost
  let record = []
  let hiscore: any
  if(ddrCode === 0) {
    if(loadKind === 1) {
      hiscore = await DB.Find<HiScoreWorld>(null, {collection: 'hiscore3', slot: loadKind})
    } else if(loadKind === 2) {
      hiscore = await DB.Find<HiScoreWorld>(null, {collection: 'hiscore3', slot: loadKind, locationId: locationId})
    } else if(loadKind === 3) {
      hiscore = await DB.Find<HiScoreWorld>(null, {collection: 'hiscore3', slot: loadKind, locationId: locationId, pcbid: pcbid})
    }
    for(const hsi of hiscore) {
      const prf = profiles.find(p => p['__refid'] === hsi['__refid'])
      record.push({
        record_str: K.ITEM('str', `${hsi.songId},${hsi.style},${hsi.difficulty},${prf.ddrCode},${prf.dancerName},${prf.area},${hsi?.rank ?? 0},${hsi?.clearKind ?? 0},${hsi.score},${hsi.ghostId}`)
      })
    }
  }
  else {
    const rival = await DB.FindOne<ProfileWorld>(null, {collection: 'profile3', ddrCode})
    if(rival) {
      hiscore = await DB.Find<ScoreWorld>(rival['__refid'], {collection: 'score3'})
    }
    for(const hsi of hiscore) {
      record.push({
        record_str: K.ITEM('str', `${hsi.songId},${hsi.style},${hsi.difficulty},${ddrCode},${rival.dancerName},0,${hsi.rank},${hsi.clearKind},${hsi.score},${hsi.ghostId}`)
      })
    }
  }
  return send.object({
    result: K.ITEM("s32", 0),
    record: record
  })
};

export const ghostdataload: EPR = async (info, data, send) => {
  const refid = $(data).str("data.refid");
  const ghostId = $(data).number("data.ghostid");
  let ghostData = await DB.FindOne<GhostWorld>(null, {collection: 'ghost3', ghostId: ghostId})
  if(ghostData) {
    return send.object({
      result: K.ITEM("s32", 0),
      ghostsize: K.ITEM("s32", ghostData.ghostSize),
      ghost: K.ITEM("str", ghostData.ghost)
    });
  }
  return send.object({ result: K.ITEM("s32", 0) });
};

export const mergeddataload: EPR = async (info, data, send) => {
  let mergedData = {
    leagueClass: 0,
    advanceBorder: false,
    subscribed: false,
    event: []
  }
  let players = $(data).elements('data.player_list')
  for(const player of players) {
    let curLeague = LEAGUE_WORLD.find(lg => lg.id === LEAGUE_SEASON)
    let playerProf = await DB.FindOne<ProfileWorld>(null, {collection: 'profile3', ddrCode: player.number('ddrcode')})
    let playerLeague = await DB.FindOne<LeagueWorld>(playerProf['__refid'], {collection: 'league3'})
    let tempEvent = await DB.Find<EventWorld>(playerProf['__refid'], {collection: "event3"});
    let playerEvent = await loadEventData(tempEvent, playerProf['__refid'])
    if(playerLeague) {
      let border = curLeague.advanceBorder[playerLeague.class > 0 ? playerLeague.class - 1 : 0]
      if(playerLeague.class > mergedData.leagueClass) mergedData.leagueClass = playerLeague.class
      if(playerLeague.score >= border) mergedData.advanceBorder = true
    }
    if(playerProf.subscribed) mergedData.subscribed = true

    for(const e of playerEvent) {
      let eInd = mergedData.event.findIndex(mde => mde.id === e.id)
      if(eInd < 0) {
        mergedData.event.push(e)
      } else {
        if(e.saveData > mergedData.event[eInd].saveData) {
          mergedData.event[eInd].compTime = e.compTime
          mergedData.event[eInd].saveData = e.saveData
        }
      }
    }
  }

  return send.object({
    result: K.ITEM('s32', 0),
    league_class: K.ITEM('s32', mergedData.leagueClass),
    is_advance_border_exceeded: K.ITEM('bool', mergedData.advanceBorder),
    is_exists_subscribed_user: K.ITEM('bool', mergedData.subscribed),
    event: mergedData.event.map(e => ({
      eventid: K.ITEM('s32', e.id),
      eventtype: K.ITEM('s32', e.type),
      eventno: K.ITEM('s32', e.no),
      condition: K.ITEM('s32', e.cond),
      reward: K.ITEM('s32', e.rwrd),
      comptime: K.ITEM('u64', BigInt(e.compTime)),
      savedata: K.ITEM('u64', BigInt(e.saveData))
    }))
  });
};

export const taboowordcheck: EPR = async (info, data, send) => {
  // Automatically accept word
  return send.object({
    result: K.ITEM("s32", 0),
    is_taboo: K.ITEM("bool", false)
  });
};

export const minidump: EPR = async (info, data, send) => {
  return send.object({ result: K.ITEM('s32', 0) })
};

function getDate(): number {
  let time = new Date();
  let tempDate = time.getDate();
  const currentTime = parseInt((time.getTime()/100000) as unknown as string)*100;
  return currentTime
}

const loadEventData = async (eventData, refid) => {
  let result = []
  for(const event of EVENTS_WORLD) {
    if(event.id === 118 && event.type === 9999 && !IO.Exists('webui/uploads/coursedb.xml')) continue
    let eData = eventData.find(e => e.eventId === event.id)
    let condmet = true
    let compTime = 0
    let saveData = 0
    if(event.dep) {
      event.dep.forEach(dep => {
        if(eventData.find(e => e.eventId === dep) === undefined) condmet = false
      })
    } 
    if(event.type === 201) {
      if(eData && eData.compTime !== 0) condmet = false
      compTime = 0
      saveData = 1
    }
    else if([70, 71, 72, 73, 74, 81, 82, 83, 84].includes(event.type)) compTime = (eData && eData.compTime !== 0) ? eData.compTime : 0
    else if([25, 90].includes(event.type)) {
      compTime = (!eData || eData.compTime !== 0) ? 0 : eData.compTime
      // extra savior fix (071925)
      if(event.type === 25 && event.no !== 0 && eData && (eData.compTime === 1 && eData.saveData === 1)) {
        await DB.Upsert<EventWorld>(refid, {collection: "event3", eventId: eData.eventId}, {$set: {saveData: event.cond}})
        saveData = event.cond
      }
    }
    else if([15, 16, 17, 18, 43].includes(event.type)) {
      // check if not dan rank unlock eventids, otherwise load from db as normal
      if(![657, 658, 659, 660].includes(event.id)) {
        if(!eData) compTime = 1
        saveData = 1
      }
      else {
        compTime = eData?.compTime ?? 0
      }
    }
    
    if(condmet) {
      let finCompTime = 0
      if(event.type === 9999 && event.id === 101 && !U.GetConfig('world_league')) continue

      // dan unlock requires compTime > 1 for completed data to prevent unlock window from popping up again
      if([657, 658, 659, 660].includes(event.id)) {
        const danComplete = eventData.filter(e => [657, 658, 659, 660].includes(e.eventId) && e.saveData === 1).length + 1
        finCompTime = (eData?.compTime ?? 0) === 1 ? danComplete : 0
      } 
      else finCompTime = compTime
      
      result.push({
        id: event.id,
        type: event.type,
        no: event.no,
        cond: event.cond,
        rwrd: event.rwrd,
        compTime: finCompTime,
        saveData: (eData) ? eData.saveData : saveData
      })  
    }
  }
  return result
}