import { Profile } from '../models/profile'
import { Param } from '../models/param'
import { MusicRecord } from '../models/music_record'
import { ValgeneTicket } from '../models/valgene_ticket'
import { Skill } from '../models/skill'
import { getVersion, IDToCode, GetCounter } from '../utils'
import { Mix } from '../models/mix'
import { Rival } from '../models/rival'
import { Item } from '../models/item'
import { WeeklyMusicScore } from '../models/weeklymusic'
import { PluginSettings } from '../models/settings'
import { COURSES2 } from '../data/ii'
import { COURSES3 } from '../data/gw'
import { COURSES4 } from '../data/hh'
import { COURSES5 } from '../data/vw'
import { PREGENE, COURSES6, MUSIC_OVERRIDE6 } from '../data/exg'
import { PREGENE7, COURSES7, MUSIC_OVERRIDE7 } from '../data/nbl'
import { textureslist } from '../data/webui'
import * as fs from 'fs'
import { PNG } from '../webui/asset/js/pngjs/png.js'
import { DB_VER } from './migrate'
import { getDateCodeInit } from '../utils'

const translate_table = {
      '龕': '€',
      '釁': '🍄',
      '驩': 'Ø',
      '曦': 'à',
      '齷': 'é',
      '骭': 'ü',
      '齶': '♡',
      '彜': 'ū',
      '罇': 'ê',
      '雋': 'Ǜ',
      '鬻': '♃',
      '鬥': 'Ã',
      '鬆': 'Ý',
      '曩': 'è',
      '驫': 'ā',
      '齲': '♥',
      '騫': 'á',
      '趁': 'Ǣ',
      '鬮': '¡',
      '盥': '⚙︎',
      '隍': '︎Ü',
      '頽': 'ä',
      '餮': 'Ƶ',
      '黻': '*',
      '蔕': 'ũ',
      '闃': 'Ā',
      '饌': '²',
      '煢': 'ø',
      '鑷': 'ゔ',
      '墸': '͟͟͞ ',
      '鹹': 'Ĥ',
      '瀑': 'À',
      '疉': 'Ö',
      '鑒': '₩',
      '麌': 'ó',
      '糶': '⁽',
      '矚': 'ଘ',
      '鱶': '˙',
      '纛': '꒳',
      '鱧': 'ଓ',
      '讙': '⁾'
}

export const updateProfile = async (data: {
  refid: string;
  name?: string;
  appeal?: string;
  akaname?: string;
  bplSupport?: string;
  bplPro?: boolean;
  nemsys?: string;
  bgm?: string;
  subbg?: string;
  stampLA?: string;
  stampLB?: string;
  stampLC?: string;
  stampLD?: string;
  stampRA?: string;
  stampRB?: string;
  stampRC?: string;
  stampRD?: string;
  sysBG?: string;
  valgeneTicket?: string;
  skilltitle?: string;
  creatorItem?: string;
  version_select?: string;
  blasterPass?: string;
}) => {
  if (data.refid == null) return;

  const update: Update<Profile>['$set'] = {};
  let custom = await DB.FindOne<Param>(data.refid, {collection: 'param', version: parseInt(data.version_select) ,type: 2, id: 2})
  let customParam = (!custom) ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] : custom['param']

  if (data.name && data.name.length > 0) {
    const validName = data.name
      .toUpperCase()
      .replace(/[^ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?#$&*\-\.\ ]/g, '')
      .slice(0, 8);
    if (validName.length > 0) update.name = validName;
  }

  if (data.appeal && data.appeal.length > 0) {
    const validAppeal = parseInt(data.appeal);
    if (!_.isNaN(validAppeal)) update.appeal = validAppeal;
  }

  if (data.akaname && data.akaname.length > 0) {
    const validAka = parseInt(data.akaname);
    if (!_.isNaN(validAka)) update.akaname = validAka;
  }

  if (data.bplSupport && data.bplSupport.length > 0) {
    const validBplSupport = data.bplPro ? parseInt(data.bplSupport) + 10 : parseInt(data.bplSupport);
    if (!_.isNaN(validBplSupport)) update.bplSupport = validBplSupport;
  }

  if (data.creatorItem && data.creatorItem.length > 0) {
    const validCreatorItem = parseInt(data.creatorItem);
    if (!_.isNaN(validCreatorItem)) update.creatorItem = validCreatorItem;
  }

  update.blasterPass = Number(data.blasterPass === 'on');

  if (data.bgm && data.bgm.length > 0) {
    const validBGM = parseInt(data.bgm);
    if (!_.isNaN(validBGM)) customParam[0] = validBGM;
  }

  if (data.subbg && data.subbg.length > 0) {
    const validSubbg = parseInt(data.subbg);
    if (!_.isNaN(validSubbg)) customParam[1] = validSubbg;
  }

  if (data.nemsys && data.nemsys.length > 0) {
    const validNemsys = parseInt(data.nemsys);
    if (!_.isNaN(validNemsys)) customParam[2] = validNemsys;
  }

  if (data.stampLA && data.stampLA.length > 0) {
    const validStampLA = parseInt(data.stampLA);
    if (!_.isNaN(validStampLA)) customParam[3] = validStampLA;
  }

  if (data.stampLB && data.stampLB.length > 0) {
    const validStampLB = parseInt(data.stampLB);
    if (!_.isNaN(validStampLB)) customParam[4] = validStampLB;
  }

  if (data.stampLC && data.stampLC.length > 0) {
    const validStampLC = parseInt(data.stampLC);
    if (!_.isNaN(validStampLC)) customParam[5] = validStampLC;
  }

  if (data.stampLD && data.stampLD.length > 0) {
    const validStampLD = parseInt(data.stampLD);
    if (!_.isNaN(validStampLD)) customParam[6] = validStampLD;
  }

  if (data.stampRA && data.stampRA.length > 0) {
    const validStampRA = parseInt(data.stampRA);
    if (!_.isNaN(validStampRA)) customParam[7] = validStampRA;
  }

  if (data.stampRB && data.stampRB.length > 0) {
    const validStampRB = parseInt(data.stampRB);
    if (!_.isNaN(validStampRB)) customParam[8] = validStampRB;
  }

  if (data.stampRC && data.stampRC.length > 0) {
    const validStampRC = parseInt(data.stampRC);
    if (!_.isNaN(validStampRC)) customParam[9] = validStampRC;
  }

  if (data.stampRD && data.stampRD.length > 0) {
    const validStampRD = parseInt(data.stampRD);
    if (!_.isNaN(validStampRD)) customParam[10] = validStampRD;
  }

  if (data.sysBG && data.sysBG.length > 0) {
    const validSysBG = parseInt(data.sysBG);
    if (!_.isNaN(validSysBG)) customParam[11] = validSysBG;
  }

  await DB.Update<Profile>(
    data.refid,
    { collection: 'profile', version: parseInt(data.version_select) },
    { $set: update }
  );

  if(parseInt(data.version_select) >= 6) {
    if (parseInt(data.skilltitle) >= 0) {
      await DB.Update<Skill>(
        data.refid,
        { collection: 'skill', version: parseInt(data.version_select) },
        { $set: {
            name: parseInt(data.skilltitle)
          } 
        }
      );
    }
    
    if (parseInt(data.valgeneTicket) >= 0) {
      await DB.Upsert<ValgeneTicket>(
        data.refid,
        { collection: 'valgene_ticket' },
        { $set: {
            ticketNum: parseInt(data.valgeneTicket),
            limitDate: Date.parse('31 Dec 2099 23:59:59 GMT'),
            version: parseInt(data.version_select)
          } 
        }
      );
    }

    await DB.Upsert<Param>(
      data.refid,
      { collection: 'param', type: 2, id: 2, version: parseInt(data.version_select) },
      { $set: {
          param: customParam
        }
      }
    )
  }
};

export const copyResourcesFromGame = async (data: {}, send: WebUISend) => {
  let mdbJsonFix = [];
  let mdbJsonOmniFix = [];
  let mdbJsonFixFinal;
  let newJsonSongs = [];
  let newINFSongs = [];
  let newULTSongs = [];
  let newNemsysData = []
  let newAPCardData = []
  let newSubBGData = []
  let newBGMData = []
  let newChatStampData = []
  let newValgeneItemFiles = []
  let newAkanames = []
  let runErrors = []
  let runLogs = []
  let resourceJsonData = JSON.parse(U.DecodeString(await IO.ReadFile('webui/asset/json/data.json'), 'utf8'))
  let apCardJsonData = JSON.parse(U.DecodeString(await IO.ReadFile('webui/asset/json/appeal.json'), 'utf8'))
  let courseDataUpdateSuccess = false
  let ifsSuccess = []
  const logLine = (message: string) => {
    console.log(message)
    runLogs.push(message)
  }
  const logError = (message: string) => {
    console.log(message)
    runLogs.push('[ERROR] ' + message)
    runErrors.push(message)
  }
  
  try {
    // Get new music data from music_db.xml
    logLine('Getting new music_db info')
    let prevAssetMdb = {}
    let difLbl = ['', '', 'INF', 'GRV', 'HVN', 'VVD', 'XCD', 'NBL']
    if(IO.Exists('webui/asset/json/music_db.json')) {
      prevAssetMdb = JSON.parse(U.DecodeString(await IO.ReadFile('webui/asset/json/music_db.json'), 'utf8'))
    }

    if (_.isEmpty(prevAssetMdb)) {
      prevAssetMdb = {
        'mdb': {
          'music': []
        }
      }
    }
    for (let ver = 0; ver <= 7; ver++) {
      if(!IO.Exists('./webui/asset/uploads/' + ver + '_mdb.xml')) continue
      let musicOverride = ver === 7 ? MUSIC_OVERRIDE7 : MUSIC_OVERRIDE6
      logLine('Importing ' + ((ver === 0) ? 'omnimix' : 'SDVX' + ver) + ' mdb')
      let mdb = U.parseXML(U.DecodeString(await IO.ReadFile('./webui/asset/uploads/' + ver + '_mdb.xml'), "shift_jis"), false)
      mdb.mdb.music.forEach(musicValue => {
        let distributionDate = (ver > 1) ? musicValue.info.distribution_date['@content'][0].toString() : ''
        let songTitleClean = (ver > 0 && ver < 2) ? '' : musicValue.info.title_name['@content'].replace(/[龕釁驩曦齷骭齶彜罇雋鬻鬥鬆曩驫齲騫趁鬮盥隍頽餮黻蔕闃饌煢鑷墸鹹瀑疉鑒麌糶矚鱶纛鱧讙]/g, m => translate_table[m])
        let levelDiv = (ver > 0 && ver < 6) ? 1 : (musicValue.difficulty.exhaust.difnum['@content'][0].toString().length === 3) ? 10 : 1
        if(ver === 7) levelDiv = 10
        let ind = prevAssetMdb['mdb']['music'].findIndex(item => parseInt(item['id']) == parseInt(musicValue['@attr'].id))
        let dif = [{}, {}, {}, {}, {}, {}, {}, {}]
        if (ind < 0) {
          switch (ver) {
            case 1:
              dif[ver] = {
                'novice': $(musicValue).number('difficulty.0.difnum').toString(),
                'advanced': $(musicValue).number('difficulty.1.difnum').toString(),
                'exhaust': $(musicValue).number('difficulty.2.difnum').toString(),
              }
              break
            case 2:
            case 3:
            case 4:
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'infinite': (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString(),
              } 
              break
            case 0:
            case 6:
            case 7:
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'maximum': 'maximum' in musicValue.difficulty ? (musicValue.difficulty.maximum.difnum['@content'][0] / levelDiv).toString() : '0',
                'infinite': 'infinite' in musicValue.difficulty ? (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString() : '0',
                'ultimate': 'ultimate' in musicValue.difficulty ? (musicValue.difficulty.ultimate.difnum['@content'][0] / levelDiv).toString() : '0'
              }
          }

          logLine("New song added to json: " + songTitleClean + " (" + musicValue.info.distribution_date['@content'] + ")")
          newJsonSongs.push([ musicValue['@attr'].id, '[' + musicValue.info.distribution_date['@content'] + ' | ' + musicValue['@attr'].id + '] ' + musicValue.info.title_name['@content']])
          let ovInd = musicOverride.findIndex(o => o.music_id === parseInt(musicValue['@attr'].id))
          if(ovInd > 0 && 'date' in musicOverride[ovInd]) {
            distributionDate = String(musicOverride[ovInd].date)
          }
          prevAssetMdb['mdb']['music'].push({
            'id': musicValue['@attr'].id,
            'info': {
              'title_name': songTitleClean,
              'version': musicValue.info.version['@content'][0].toString(),
              ...ver === 0 && {'omnimix': ver === 0},
              'inf_ver': musicValue.info.inf_ver['@content'][0].toString(),
              'distribution_date': distributionDate
            },
            'difficulty': dif
          })
        } else {
          dif = prevAssetMdb['mdb']['music'][ind]['difficulty']
          let newInfVer = ver > 1 && (parseInt(prevAssetMdb['mdb']['music'][ind]['info']['inf_ver']) === 0 && parseInt(prevAssetMdb['mdb']['music'][ind]['info']['inf_ver']) < (ver === 2 ? (parseInt(musicValue.difficulty.infinite.difnum['@content'][0]) !== 0 ? 2 : 0) : parseInt(musicValue.info.inf_ver['@content'][0])))
          let newUlt = ver >= 6 && !('ult' in prevAssetMdb['mdb']['music'][ind]['info']) && 'ultimate' in musicValue.difficulty
          if(songTitleClean !== '') prevAssetMdb['mdb']['music'][ind]['info']['title_name'] = songTitleClean
          prevAssetMdb['mdb']['music'][ind]['info']['distribution_date'] = distributionDate
          switch (ver) {
            case 0:
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'maximum': 'maximum' in musicValue.difficulty ? (musicValue.difficulty.maximum.difnum['@content'][0] / levelDiv).toString() : '0',
                'infinite': 'infinite' in musicValue.difficulty ? (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString() : '0',
                'ultimate': 'ultimate' in musicValue.difficulty ? (musicValue.difficulty.ultimate.difnum['@content'][0] / levelDiv).toString() : '0'
              }
              prevAssetMdb['mdb']['music'][ind]['info']['distribution_date'] = musicValue.info.distribution_date['@content'][0].toString()
              prevAssetMdb['mdb']['music'][ind]['info']['omnimix'] = true
              if(newInfVer) prevAssetMdb['mdb']['music'][ind]['info']['inf_ver'] = musicValue.info.inf_ver['@content'][0].toString()
              break
            case 1:
              dif[ver] = {
                'novice': $(musicValue).number('difficulty.0.difnum').toString(),
                'advanced': $(musicValue).number('difficulty.1.difnum').toString(),
                'exhaust': $(musicValue).number('difficulty.2.difnum').toString(),
              }
              break
            case 2:
            case 3:
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'infinite': (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString(),
              } 
              if(ver === 3) {
                prevAssetMdb['mdb']['music'][ind]['info']['distribution_date'] = musicValue.info.distribution_date['@content'][0].toString()
                if(newInfVer) prevAssetMdb['mdb']['music'][ind]['info']['inf_ver'] = musicValue.info.inf_ver['@content'][0].toString()
              }
              break
            case 4:
            case 5:
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'maximum': !('maximum' in musicValue.difficulty) ? '0' : (musicValue.difficulty.maximum.difnum['@content'][0] / levelDiv).toString(),
                'infinite': (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString(),
              }
              prevAssetMdb['mdb']['music'][ind]['info']['distribution_date'] = musicValue.info.distribution_date['@content'][0].toString()
              if(newInfVer) prevAssetMdb['mdb']['music'][ind]['info']['inf_ver'] = musicValue.info.inf_ver['@content'][0].toString()
              break
            case 6:
            case 7:
              let distributionDate = musicValue.info.distribution_date['@content'][0].toString()
              let ovInd = musicOverride.findIndex(o => o.music_id === parseInt(musicValue['@attr'].id))
              if(ovInd > 0 && 'date' in musicOverride[ovInd]) {
                distributionDate = String(musicOverride[ovInd].date)
              }
              dif[ver] = {
                'novice': (musicValue.difficulty.novice.difnum['@content'][0] / levelDiv).toString(),
                'advanced': (musicValue.difficulty.advanced.difnum['@content'][0] / levelDiv).toString(),
                'exhaust': (musicValue.difficulty.exhaust.difnum['@content'][0] / levelDiv).toString(),
                'maximum': 'maximum' in musicValue.difficulty ? (musicValue.difficulty.maximum.difnum['@content'][0] / levelDiv).toString() : '0',
                'infinite': 'infinite' in musicValue.difficulty ? (musicValue.difficulty.infinite.difnum['@content'][0] / levelDiv).toString() : '0',
                'ultimate': 'ultimate' in musicValue.difficulty ? (musicValue.difficulty.ultimate.difnum['@content'][0] / levelDiv).toString() : '0'
              }
              if(newInfVer) prevAssetMdb['mdb']['music'][ind]['info']['inf_ver'] = musicValue.info.inf_ver['@content'][0].toString()
              break
          }
          if(newInfVer) {
            logLine("New chart: [" + difLbl[prevAssetMdb['mdb']['music'][ind]['info']['inf_ver']] + "] " + prevAssetMdb['mdb']['music'][ind]['info'].title_name + " (" + musicValue.info.distribution_date['@content'] + ")") 
            newINFSongs.push([ musicValue['@attr'].id, '[' + musicValue.info.distribution_date['@content'] + ' | ' + musicValue['@attr'].id + '] ' + musicValue.info.title_name['@content']  + ' (' + difLbl[prevAssetMdb['mdb']['music'][ind]['info']['inf_ver']] + ')'])
          }
          if(newUlt) {
            logLine("New chart: [ULT] " + musicValue.info.title_name['@content'] + " (" + musicValue.info.distribution_date['@content'] + ")") 
            newULTSongs.push([ musicValue['@attr'].id, '[' + musicValue.info.distribution_date['@content'] + ' | ' + musicValue['@attr'].id + '] ' + musicValue.info.title_name['@content']])
            prevAssetMdb['mdb']['music'][ind]['info']['ult'] = true
          }
          prevAssetMdb['mdb']['music'][ind]['difficulty'] = dif
        }
      })
    }
    IO.WriteFile('webui/asset/json/music_db.json', JSON.stringify(prevAssetMdb, null, 4));

    // Copying new nemsys files from gamedata
    logLine("Copying new nemsys files from gamedata")
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/game_nemsys")) {
      let nemsysFiles = await IO.ReadDir(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/game_nemsys")
      for await (const nemsys of nemsysFiles) {
        let fileToWrite = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/game_nemsys/" + nemsys.name)
        if(!IO.Exists('webui/asset/nemsys/' + nemsys.name.substring(0, (nemsys.name.length - 4)) + ".png") && !IO.Exists('webui/asset/nemsys/' + nemsys.name.substring(0, (nemsys.name.length - 4)) + ".jpg")) {
          logLine("[nemsys] copying " + nemsys.name)
          IO.WriteFile('webui/asset/nemsys/' + nemsys.name, fileToWrite)
          newNemsysData.push(nemsys.name)
        }

        if(nemsys.name.match(/([0-9]+)/g) != undefined) {
          let nemsysId = parseInt(nemsys.name.match(/([0-9]+)/g)[0])
          if(nemsysId && ![8, 9, 10, 11, 47].includes(nemsysId) && resourceJsonData.nemsys.find(nem => nem.value == nemsysId) == undefined) {
            logLine("[nemsys] adding to json: " + nemsys.name)
            resourceJsonData.nemsys.push({"value": nemsysId, "name": nemsys.name})
          }
        }
      }
    } else {
      logError('Error reading nemsys directory.')
    }

    // Copying new subbg files from gamedata
    logLine("Copying new subbg files from gamedata")
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/submonitor_bg")) {
      let subBGFiles = await IO.ReadDir(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/submonitor_bg")
      for await (const subbg of subBGFiles) {
        if (subbg.name.match(/^(subbg[_0-9]*)(\.png|\.jpg|\.mp4)/g)) {
          let fileToWrite = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/submonitor_bg/" + subbg.name)
          if(!IO.Exists('webui/asset/submonitor_bg/' + subbg.name.substring(0, (subbg.name.length - 4)) + ".png") && !IO.Exists('webui/asset/submonitor_bg/' + subbg.name.substring(0, (subbg.name.length - 4))  + ".jpg") && !IO.Exists('webui/asset/submonitor_bg/' + subbg.name.substring(0, (subbg.name.length - 4))  + ".mp4")) {
            logLine("[subbg] copying " + subbg.name)
            IO.WriteFile('webui/asset/submonitor_bg/' + subbg.name, fileToWrite)
            newSubBGData.push(subbg.name)
          } 

          let subbgId = parseInt(subbg.name.match(/([0-9]+)/g)[0])
          if(subbgId) {
            let subbgName = subbg.name
            let subbgType = 'normal'
            let foundSubbg = resourceJsonData.subbg.findIndex(subbg => subbg.value === subbgId)
            
            if(subbg.name.match(/(subbg_[0-9]+_[0-9]+)/g)) {
              subbgName = subbg.name.match(/(subbg_[0-9]+)/g)[0]
              subbgType = 'slideshow'
            } else if(subbg.name.includes('.mp4')) subbgType = 'video'
            
            if(foundSubbg == -1) {
              logLine("[subbg] adding " + subbgId + " - " + subbgName + " (" + subbgType + ")")
              resourceJsonData.subbg.push({"value": subbgId, "type": subbgType, "name": subbgName})
            }
          }
        }
      }
    } else {
      logError('Error reading submonitor_bg directory.')
    }

    // Copying new bgm files from gamedata
    logLine("Copying new bgm files from gamedata")
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/sound/custom")) {
      let bgmFiles = await IO.ReadDir(U.GetConfig('sdvx_eg_root_dir') + "/data/sound/custom")
      for await (const bgm of bgmFiles) {
        if (bgm.name.match(/(\.s3p)/g)) {
          let folderName = bgm.name.match(/(custom|special)_([0-9]*)/g)[0]
          if(folderName != '') {
            if(!IO.Exists('webui/asset/audio/' + folderName)) {
              logLine("[bgm] extracting audio files from " + bgm.name + ".")

              // Thanks to mon/s3p_extract on GitHub.
              let bufOffset = 4
              let s3pBuffer = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/sound/custom/" + bgm.name, {flag: 'r'})
              let fileMagic = s3pBuffer.toString('utf8', 0, 4)
              let fileEntries = s3pBuffer.readInt32LE(bufOffset)
              let entries = []
              bufOffset += 4
              for(let entryCtr = 0; entryCtr < fileEntries; entryCtr++) {
                entries.push(
                  {
                    offset: s3pBuffer.readInt32LE(bufOffset),
                    length: s3pBuffer.readInt32LE(bufOffset + 4)
                  }
                )
                bufOffset += 8
              }

              let filename = 0
              entries.forEach(entry => {
                let magic = s3pBuffer.toString('utf8', entry.offset, entry.offset + 4)
                let fileStart = s3pBuffer.readInt32LE(entry.offset + 4)
                let arrayBuffer = s3pBuffer.buffer.slice(entry.offset, entry.offset + entry.length)
                IO.WriteFile('webui/asset/audio/' + folderName + '/' + filename + '.wma', s3pBuffer.toString('binary', entry.offset + fileStart, entry.offset + entry.length), {encoding: 'binary'})
                filename++
              })
            } 

            let bgmId = parseInt(bgm.name.match(/(?<=(custom|special)_)([0-9]*)/g)[0])
            if(bgmId && resourceJsonData.bgm.find(bgm => bgm.value == bgmId) == undefined) {
              logLine("[bgm] adding to json: " + bgmId + " - " + bgm.name)
              newBGMData.push(bgm.name)
              resourceJsonData.bgm.push({"value": bgmId, "name": bgm.name})
            }
          }
        }
      }
    } else {
      logError('Error reading BGM directory.')
    }

    // Copying new chat stamps from gamedata
    logLine("Copying new chat stamps from gamedata")
    if (IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/others/chat_stamp.xml")) {
      let chatStampData = U.parseXML(U.DecodeString(await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/others/chat_stamp.xml"), "shift_jis"), false)
      // console.log(JSON.stringify(chatStampData.chat_stamp_data))
      for (const chatStamp of chatStampData.chat_stamp_data.info) {
        if (resourceJsonData.stamp.find(stamp => stamp['value'] === chatStamp.id['@content'][0]) == undefined) {
          let stampTitle = chatStamp.title['@content'] + " " + (parseInt(chatStamp.id['@content'][0]) % 4 !== 0 ? parseInt(chatStamp.id['@content'][0]) % 4 : 4)
          logLine("[chat_stamp] " + chatStamp.id['@content'][0] + " - " + stampTitle)
          resourceJsonData.stamp.push({ "value": chatStamp.id['@content'][0], "name": stampTitle })
          newChatStampData.push(chatStamp.id['@content'][0] + ": " + chatStamp.filename['@content'])
        }
        if (!IO.Exists('webui/asset/chat_stamp/' + chatStamp.filename['@content'] + '.png') && !IO.Exists('webui/asset/chat_stamp/' + chatStamp.filename['@content'] + '.png')) {
          logLine("[chat_stamp] copying " + chatStamp.filename['@content'] + '.png')
          let fileToWrite = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/chat_stamp/" + chatStamp.filename['@content'] + ".png")
          IO.WriteFile('webui/asset/chat_stamp/' + chatStamp.filename['@content'] + '.png', fileToWrite)
        }
      }
      resourceJsonData.stamp.sort(function (a, b) { return a.value - b.value })
    } else {
      logError('Error reading chat stamp xml file.')
    }

    // Copying new valgene_item files from gamedata
    logLine("Copying new valgene_item files from gamedata")
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/valgene_item")) {
      let valgeneItemFiles = await IO.ReadDir(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/valgene_item")
      for await (const valgeneItem of valgeneItemFiles) {
        if (valgeneItem.name.substring(valgeneItem.name.length-4, valgeneItem.name.length).match(/(\.png|\.jpg)/g)) {
          let fileToWrite = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/valgene_item/" + valgeneItem.name)
          if(!IO.Exists('webui/asset/valgene_item/' + valgeneItem.name.substring(0, (valgeneItem.name.length - 4)) + ".png") && !IO.Exists('webui/asset/valgene_item/' + valgeneItem.name.substring(0, (valgeneItem.name.length - 4))  + ".jpg")) {
            logLine("[valgene_item] copying " + valgeneItem.name)
            IO.WriteFile('webui/asset/valgene_item/' + valgeneItem.name, fileToWrite)
            newValgeneItemFiles.push(valgeneItem.name)
          }

        }
      }
    } else {
      logError('Error reading valgene_item directory.')
    }

    // Copying new akanames from gamedata
    logLine("Copying new appeal titles from gamedata")
    // resourceJsonData.akaname = []

    const akaSanitize = function (akaname) {
      return akaname.replace(/\[.*?\]/g,'').replace(/&quot;/g, '"').replace(/&apos;/g, '\'').replace(/&lt;/g, '<')
    }
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/others/akaname_parts.xml")) {
      let akanameData = U.parseXML(U.DecodeString(await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/others/akaname_parts.xml"), "shift_jis"), false)
      for(const akaname of akanameData.akaname_parts.part) {
        if(resourceJsonData.akaname.find(aka => aka.value === akaname['@attr'].id) === undefined) {
          let akanameFmtd = ('@content' in akaname.word) ? akaSanitize(akaname.word['@content']) : ''
          logLine("[appeal title] adding " + akaname['@attr'].id + " - " + akanameFmtd)
          resourceJsonData.akaname.push({"value": akaname['@attr'].id, "name": akanameFmtd})
          newAkanames.push(akaname['@attr'].id + ": " + akanameFmtd)
        } 
      }
      resourceJsonData.akaname.sort(function(a, b){return parseInt(a.value) - parseInt(b.value)})
    } else {
      logError('Error reading akaname xml file.')
    }

    // Copying new appeal card data from gamedata
    logLine("Copying new appeal card data from gamedata")
    if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/others/appeal_card.xml")) {
      let apCardData = U.parseXML(U.DecodeString(await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/others/appeal_card.xml"), "shift_jis"), false)
      for(const apCard of apCardData.appeal_card_data.card) {
        if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/ap_card/" + apCard.info['texture']['@content'] + ".png")) {
          if(apCardJsonData.appeal_card_data.card.find(ap => ap['@id'] === apCard['@attr'].id) == undefined) {
            logLine("[ap_card] adding to json: " + apCard['@attr'].id + " - " + apCard.info['title']['@content'])
            apCardJsonData.appeal_card_data.card.push({"@id": apCard['@attr'].id, "info": {"texture": apCard.info['texture']['@content'], "title": apCard.info['title']['@content']}})
            newAPCardData.push(apCard['@attr'].id + ": " + apCard.info['texture']['@content'] + "(" + apCard.info['title']['@content'] + ")")
          }
          if(!IO.Exists('webui/asset/ap_card/' + apCard.info['texture']['@content'] + '.png') && !IO.Exists('webui/asset/ap_card/' + apCard.info['texture']['@content'] + '.jpg')) {
            logLine("[ap_card] copying " + apCard.info['texture']['@content'] + '.png')
            let fileToWrite = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + "/data/graphics/ap_card/" + apCard.info['texture']['@content'] + ".png")
            IO.WriteFile('webui/asset/ap_card/' + apCard.info['texture']['@content'] + '.png', fileToWrite)
          }
        }
      }
      apCardJsonData.appeal_card_data.card.sort(function(a, b){return parseInt(a['@id']) - parseInt(b['@id'])})
    } else {
      logError('Error reading appeal card xml file.')
    }

    await IO.WriteFile('webui/asset/json/data.json', JSON.stringify(resourceJsonData, null, 4))
    await IO.WriteFile('webui/asset/json/appeal.json', JSON.stringify(apCardJsonData, null, 4))

    // Extract textures from ifs files using pngjs. Massive thanks to https://github.com/mon/ifstools
    logLine("Extracting textures from IFS files")
    for(let listIter = 0; listIter < textureslist.length; listIter++) {
      let manifestJson = {}
      let bufOffset = 0
      let magic = '6CAD8F89'
      logLine(textureslist[listIter]['file'] + ":")
      if(IO.Exists(U.GetConfig('sdvx_eg_root_dir') + textureslist[listIter].file)) {
        let ifsBuffer = await IO.ReadFile(U.GetConfig('sdvx_eg_root_dir') + textureslist[listIter].file, {flag: 'r'})
        if(!fs.existsSync(IO.Resolve('webui/asset') + '/' + textureslist[listIter].asset_folder)) {
          fs.mkdirSync(IO.Resolve('webui/asset') + '/' + textureslist[listIter].asset_folder)
        }
        let header = Buffer.from(ifsBuffer.buffer.slice(0, 36))
        let sig = header.readUInt32BE().toString(16).toUpperCase()
        bufOffset += 4
        if(sig === magic) {
          bufOffset += 12
          let manifest_end = ifsBuffer.readUInt32BE(bufOffset)
          bufOffset += 4
          let md5_hash = ifsBuffer.toString('hex', bufOffset, bufOffset + 16)
          bufOffset += 16
          for(const texData of textureslist[listIter].data) {
            if(md5_hash === texData['md5']) {
              for(let texIter = 0; texIter < texData['textures'].length; texIter++) {
                let tdFileName = texData['textures'][texIter][0]
                let tdOffset = parseInt(texData['textures'][texIter][1].toString())
                let tdSize = parseInt(texData['textures'][texIter][2].toString())
                let tdUvrect = texData['textures'][texIter][3]
                let tdImgRect = texData['textures'][texIter][4]

                if(!IO.Exists('webui/asset/' + textureslist[listIter].asset_folder + '/' + tdFileName)) {
                  let imgBufferHead = Buffer.from(ifsBuffer.buffer.slice(manifest_end + tdOffset, manifest_end + tdOffset + 8))
                  let imgBufferHeadOff = 0
                  let imgBuffer = Buffer.from(ifsBuffer.buffer.slice(manifest_end + tdOffset + 8, manifest_end + tdOffset + tdSize))
                  let imgBufferOff = 0
                  let imgUncompressedSize = imgBufferHead.readUInt32BE(imgBufferHeadOff)
                  imgBufferHeadOff += 4
                  let imgCompressedSize = imgBufferHead.readUInt32BE(imgBufferHeadOff)
                  imgBufferHeadOff += 4

                  // Decompression algorithm & code from ifstools/handlers/lz77.py
                  let decompressed = []
                  let contLoop = true
                  let diff, flag, w, position, length
                  while(contLoop) {
                    flag = imgBuffer.readUInt8(imgBufferOff)
                    imgBufferOff++
                    for(let i = 0; i < 8; i++){
                      if (((flag >> i) & 1) === 1) {
                        decompressed.push(imgBuffer.readUInt8(imgBufferOff))
                        imgBufferOff++
                      }
                      else {
                        w = imgBuffer.readUInt16BE(imgBufferOff)
                        imgBufferOff+=2
                        position = (w >> 4)
                        length = (w & 0x0F) + 3
                        if(position === 0) {
                          contLoop = false
                          break;
                        }
                        if(position > decompressed.length) {
                          diff = 0
                          diff = position - decompressed.length
                          diff = Math.min(diff, length)
                          for(let e2p = 0; e2p < diff; e2p++) {
                            decompressed.push(0)
                          }
                          length -= diff
                        }
                        if (-position+length < 0) {
                          decompressed.push(...decompressed.slice(decompressed.length + (-position), decompressed.length + (-position+length)))
                        }
                        else {
                          for(let loop = 0; loop < length; loop++) {
                            decompressed.push(decompressed[decompressed.length + (-position)])
                          }
                        }
                      }
                    }
                  }

                  // Swap red and blue data (RGBA -> BGRA)
                  if(decompressed.length === imgUncompressedSize) {
                    for(let decCtr = 0; decCtr < decompressed.length; decCtr += 4) {
                      decompressed[decCtr + 2] = [decompressed[decCtr], decompressed[decCtr] = decompressed[decCtr + 2]][0];
                    }

                    let pngf = new PNG({
                      width: Math.floor(tdImgRect[1]/2) - Math.floor(tdImgRect[0]/2),
                      height: Math.floor(tdImgRect[3]/2) - Math.floor(tdImgRect[2]/2),
                      bitDepth: 8,
                      colorType: 6,
                      inputHasAlpha: true
                    })

                    pngf.data = Buffer.from(decompressed)
                    const outputStream = await fs.createWriteStream(IO.Resolve('webui/asset') + '/' + textureslist[listIter].asset_folder + '/' + tdFileName);
                    await pngf.pack().pipe(outputStream);
                    logLine(' - ' + tdFileName + ' created successfully.');
                    ifsSuccess.push(textureslist[listIter].file + ' - ' + tdFileName)
                  } else {
                    logError('decompression mismatch for ' + textureslist[listIter]['file'] + '/' + tdFileName)
                  }
                }
              }
            }
          }
        } else {
          logError('IFS file "' + textureslist[listIter].file + '" unsupported/invalid.')
        }
      } else {
        logError('Error reading ' + textureslist[listIter].file + '.')
      }
    }

    logLine("Updating course_data.json")

    let courseData = JSON.parse(U.DecodeString(await IO.ReadFile('webui/asset/json/course_data.json'), 'utf8'))
    for(let cIter = 0; cIter < courseData.courseData.length; cIter++) {
      if(courseData.courseData[cIter].version === 2) {
        courseData.courseData[cIter].info = COURSES2
        courseDataUpdateSuccess = true
      } else if(courseData.courseData[cIter].version === 3) {
        courseData.courseData[cIter].info = COURSES3
        courseDataUpdateSuccess = true
      } else if(courseData.courseData[cIter].version === 4) {
        courseData.courseData[cIter].info = COURSES4
        courseDataUpdateSuccess = true
      } else if(courseData.courseData[cIter].version === 5) {
        courseData.courseData[cIter].info = COURSES5
        courseDataUpdateSuccess = true
      } else if(courseData.courseData[cIter].version === 6) {
        courseData.courseData[cIter].info = COURSES6
        courseDataUpdateSuccess = true
      } else if(courseData.courseData[cIter].version === 7) {
        courseData.courseData[cIter].info = COURSES7
        courseDataUpdateSuccess = true
      }
    }
    if(courseDataUpdateSuccess === false) logError('[course_data] Update unsuccessful.')

    await IO.WriteFile('webui/asset/json/course_data.json', JSON.stringify(courseData, null, 4))
    
    logLine("Update complete!")
    send.json(
      {
        status: 'ok',
        logs: runLogs,
        course: courseDataUpdateSuccess,
        ifs: ifsSuccess,
        akaname: newAkanames,
        nemsys: newNemsysData,
        apCard: newAPCardData,
        subbg: newSubBGData,
        bgm: newBGMData,
        chatStamp: newChatStampData,
        valgeneItemFiles: newValgeneItemFiles,
        jsonSongs: newJsonSongs.sort((a, b) => a[0] - b[0]),
        infSongs: newINFSongs.sort((a, b) => a[0] - b[0]),
        ultSongs: newULTSongs.sort((a, b) => a[0] - b[0]),
        errors: runErrors
      }
    )
  } catch (error) {
    let stack = (error && error.stack) ? error.stack : String(error)
    logError(stack)
    send.json(
      {
        status: 'error',
        logs: runLogs,
        errors: runErrors
      }
    )
  }     
}

export const getRivalScores = async (data: { rivalId: string; refid: string; version: string; }, send: WebUISend) => {
  let ver = parseInt(data.version)
  let rival = await DB.FindOne<Rival>(data.refid, {collection: 'rival', refid: data.rivalId, version: ver})
  send.json({
    rival: await DB.FindOne<Profile>(data.rivalId, {collection: 'profile', version: ver}),
    yourScores: await DB.Find<MusicRecord>(data.refid, { collection: 'music', version: ver }),
    rivalScores: await DB.Find<MusicRecord>(rival.refid, { collection: 'music', version: ver })
  })
}

export const addRival = async (data: { rivalId: string; refid: string; version: string }, send: WebUISend) => {
  let ver = parseInt(data.version)
  let you = await DB.FindOne<Profile>(data.refid, {collection: 'profile', version: ver})
  let rival = await DB.FindOne<Profile>(data.rivalId, {collection: 'profile', version: ver})

  let checkMutual = (await DB.Count<Rival>(data.rivalId, {collection: 'rival', refid: data.refid, version: ver}) > 0)
  if(await DB.Count<Rival>(data.refid, {collection: 'rival', refid: data.rivalId, version: ver}) === 0) {
    if(checkMutual) {
      DB.Upsert<Rival>(data.rivalId, {collection: "rival", sdvxID: you.id, refid: data.refid, name: you.name, version: ver}, {$set: {mutual: checkMutual, dbver: DB_VER}})
    }
    DB.Insert<Rival>(data.refid, {collection: "rival", sdvxID: rival.id, refid: data.rivalId, name: rival.name, version: ver, mutual: checkMutual, dbver: DB_VER})
    send.json({
      "msg": "Successfully added profile to rival. In order for your rivals to appear in-game, they need to add you as their rival as well."
    })
  } else {
    if(checkMutual) {
      DB.Upsert<Rival>(data.rivalId, {collection: "rival", sdvxID: you.id, refid: data.refid, name: you.name, version: ver}, {$set: {"mutual": false, dbver: DB_VER}})
    }
    DB.Remove<Rival>(data.refid, {collection: "rival", sdvxID: rival.id, refid: data.rivalId, name: rival.name, version: ver, dbver: DB_VER})
    send.json({
      "msg": "Successfully removed rival."
    })
  }
}

export const preGeneRoll = async (data: { set: number, refid: string, items: [] }, send: WebUISend) => {
  let mergePregene = PREGENE.concat(PREGENE7)
  let itemId = {
    'crew': 11,
    'stamp': 17,
    'subbg': 18,
    'bgm': 19,
    'nemsys': 20,
    'sysbg': 21
  }
  let nblHave = (await DB.Count<Profile>(data.refid, {collection: 'profile', version: 7}) === 1)
  let preGeneSet = mergePregene.find(itemSet => itemSet.id === data.set)
  let finishedRolling = false
  if(preGeneSet != undefined) {
    while(!finishedRolling) {
      let rollWhat = 0
      let probability = Math.random();
      console.log("Rolling Premium Generator")
      for(const probIndex in preGeneSet.probability) {
        if(probability <= preGeneSet.probability[probIndex]) {
          rollWhat = parseInt(probIndex);
          break;
        }
        if(parseInt(probIndex) === preGeneSet.probability.length - 1) rollWhat = parseInt(probIndex);
      }

      let unobtainedItems = preGeneSet.items[Object.keys(preGeneSet.items)[rollWhat]].map((x) => x)
      data.items.filter(item => item['version'] === (nblHave ? 7 : 6)).forEach(item => {
        let checkId = 0;
        checkId = item['id']
        if(item['type'] == 17) checkId = (item['id'] / 4)
        if(item['type'] == itemId[Object.keys(preGeneSet.items)[rollWhat]] && preGeneSet.items[Object.keys(preGeneSet.items)[rollWhat]].includes(checkId)) {
          unobtainedItems.splice(unobtainedItems.indexOf(checkId), 1)
        }
      })
      if(unobtainedItems.length > 0) {
        let randomItemIndex = Math.floor(Math.random() * unobtainedItems.length);
        console.log("Rolled item id: " + unobtainedItems[randomItemIndex] + " | item type: " + itemId[Object.keys(preGeneSet.items)[rollWhat]])
        if(itemId[Object.keys(preGeneSet.items)[rollWhat]] == 17) {
          for(let stampID = (unobtainedItems[randomItemIndex] * 4) - 3; stampID <= (unobtainedItems[randomItemIndex] * 4); stampID++) {
            DB.Upsert(data.refid, { collection: "item", type: itemId[Object.keys(preGeneSet.items)[rollWhat]], id: stampID, version: 7 },
              { $set: {"param": 1} }
            )

            if(preGeneSet.id <= 22) {
              DB.Upsert(data.refid, { collection: "item", type: itemId[Object.keys(preGeneSet.items)[rollWhat]], id: stampID, version: 6 },
                { $set: {param: 1} }
              )
            }
          }
        } else {
          DB.Upsert(data.refid, { collection: "item", type: itemId[Object.keys(preGeneSet.items)[rollWhat]], id: unobtainedItems[randomItemIndex], version: 7 },
            { $set: {param: 1} }   
          )

          if(preGeneSet.id <= 22) {
            DB.Upsert(data.refid, { collection: "item", type: itemId[Object.keys(preGeneSet.items)[rollWhat]], id: unobtainedItems[randomItemIndex], version: 6 },
              { $set: {param: 1} }   
            )
          }
        }
        let finalItemType = (Object.keys(preGeneSet.items)[rollWhat] === 'subbg') ? 'bg' : Object.keys(preGeneSet.items)[rollWhat]
        finishedRolling = true
        send.json(
          {
            status: 'ok',
            id: unobtainedItems[randomItemIndex],
            type: finalItemType
          }
        )
      } else {
        console.log("No more " + Object.keys(preGeneSet.items)[rollWhat] + " items to get, will re-roll.")
      }
    }
  } else console.log('pregeneset none')
}

export const preGeneReward = async (data: { reward: [], refid: string }, send: WebUISend) => {
  let reward = Object.values(data.reward)
  let rewardItem = await DB.Find<Item>(data.refid, {collection: 'item', type: reward[0], id: reward[1], param: reward[2]})
  if(rewardItem.length === 0) {
    await DB.Upsert(data.refid, { collection: "item", type: reward[0], id: reward[1], version: 7 }, { $set: { param: reward[2] } })
    if(reward[5] <= 22) await DB.Upsert(data.refid, { collection: "item", type: reward[0], id: reward[1], version: 6 }, { $set: { param: reward[2] } })
    send.json({
      received: true,
      reward: reward
    })
  } else {
    send.json({
      received: false,
      reward: reward
    })
  }
}

export const manageEvents = async (data: { eventConfig: {} }) => {
  IO.WriteFile('webui/asset/config/events.json', JSON.stringify(data.eventConfig, null, 4));
}

export const manageStartupFlags = async (data: { flagConfig: {} }) => {
  IO.WriteFile('webui/asset/config/flags.json', JSON.stringify(data.flagConfig, null, 4));
}

export const addWeekly = async(data: { mid: number }) => {
  let dateToday = new Date()
  let weekly = []
  let newStart = 0
  let newWeekId = 1
  if(IO.Exists('webui/asset/config/weeklymusic.json')) weekly = JSON.parse(U.DecodeString(await IO.ReadFile('webui/asset/config/weeklymusic.json'), 'utf8'))

  let curWeekMonday = new Date(dateToday)
  curWeekMonday.setUTCHours(1, 0, 0)
  let dayOffset = (dateToday.getDay() === 0) ? -6 : 1 - dateToday.getDay()
  curWeekMonday.setDate(dateToday.getDate() + dayOffset)

  if(weekly.length > 0) {
    let newStartDate = new Date(Number(weekly[weekly.length - 1].start))
    let newEndDate = new Date(Number(weekly[weekly.length - 1].end))
    newStartDate.setDate(newStartDate.getDate() + 7)
    newEndDate.setDate(newEndDate.getDate() + 7)

    if(newStartDate <= curWeekMonday) {
      newStartDate = new Date(curWeekMonday)
      newEndDate = new Date(curWeekMonday)
      newEndDate.setDate(newEndDate.getDate() + 7)
      newEndDate.setUTCHours(0, 59, 59)
    }
    weekly.push({
      weekId: weekly[weekly.length - 1].weekId + 1,
      musicId: data.mid,
      start: Number(BigInt(newStartDate)),
      end: Number(BigInt(newEndDate))
    })
  } else {
    let newEndDate = new Date(curWeekMonday)
    newEndDate.setDate(newEndDate.getDate() + 7)
    newEndDate.setUTCHours(0, 59, 59)
    weekly.push({
      weekId: 1,
      musicId: data.mid,
      start: Number(BigInt(curWeekMonday)),
      end: Number(BigInt(newEndDate))
    })
  }

  IO.WriteFile('webui/asset/config/weeklymusic.json', JSON.stringify(weekly, null, 4));
}

export const getWeekRankList = async(data: { week: number, mid: number, mtype: number, version: number}, send: WebUISend) => {
  let results = await getRankListDB(data.week, data.mid, data.mtype, data.version)
  send.json({
    results: results
  })
}

export async function getRankListDB(week, mid, mtype, version) {
  let rankResults = await DB.Find<WeeklyMusicScore>(null, {collection: 'weeklymusicscore', version, week: week, mid: mid, mtype: mtype})
  let jRankResults = []
  if (rankResults.length > 0) {
    jRankResults = rankResults.sort((a, b) => b.exscore - a.exscore || b['updatedAt'].localeCompare(a['updatedAt']))
    jRankResults = jRankResults.map((e, ind) => ({
      refid: e['__refid'],
      name: e.name,
      date: e['updatedAt'].getFullYear() + '-' + String(e['updatedAt'].getMonth() + 1).padStart(2, "0") + '-' + String(e['updatedAt'].getDate()).padStart(2, "0") + ' ' + String(e['updatedAt'].getHours()).padStart(2, "0") + ":" + String(e['updatedAt'].getMinutes()).padStart(2, "0") + ":" + String(e['updatedAt'].getSeconds()).padStart(2, "0"),
      week: week,
      mid: mid,
      mtype: mtype,
      exscore: e.exscore,
      rank: ind + 1
    }))
  } 
  return jRankResults
}

export const getDateCode = async(data: {}, send: WebUISend) => {
  send.json({
    datecode: await getDateCodeInit()
  })
}

export const saveCustomAkanames = async(data: { akanames: string[] }, send: WebUISend) => {
  var success = true
  let akanames = data.akanames
  try {
    await DB.Upsert<PluginSettings>({collection: 'settings'}, {$set: {akanames: akanames}})
  }
  catch {
    success = false
  }
  send.json({
    success: success 
  })
}

export const saveMorePluginSettings = async(data: { settings: {} }, send: WebUISend) => {
  var success = true
  let settings = data.settings
  try {
    await DB.Upsert<PluginSettings>({collection: 'settings'}, {$set: settings})
  }
  catch {
    success = false
  }
  send.json({
    success: success 
  })
}

export const getMorePluginSettings = async(data: string[], send: WebUISend) => {
  var pluginSet = await DB.FindOne<PluginSettings>({collection: 'settings'})
  send.json({
    pluginSettings: pluginSet
  })
}

export const updateMix = async (data: {
  refid: string;
  redirect: string;
  code: string;
  name?: string;
  creator?: string;
}, send: WebUISend) => {
  const update: Update<Mix>['$set'] = {};

  if (data.name && data.name.length > 0) {
    if (data.name.length > 0) update.name = data.name;
  }

  if (data.creator && data.creator.length > 0) {
    // const validCreator = data.creator
    //   .toUpperCase()
    //   .replace(/[^ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?#$&*\-\.\ ]/g, '')
    //   .slice(0, 8);
    if (data.creator.length > 0) update.creator = data.creator;
  }

  await DB.Update<Mix>(
    data.refid,
    { collection: 'mix', version: 5, code: data.code },
    { $set: update }
  );

  let urlRedirect = new URL(data.redirect)
  urlRedirect.searchParams.delete('edit')
  send.redirect(`${urlRedirect.pathname}${urlRedirect.search}`)
};

export const importMix = async (data: { refid: string, json: string }) => {
  if (data.json.startsWith('`')) {
    data.json = data.json.slice(1);
  }

  if (data.json.endsWith('`')) {
    data.json = data.json.slice(0, data.json.length - 1);
  }

  const mix: any[] = JSON.parse(data.json);

  let code = mix[0];
  while (await DB.FindOne<Mix>({ collection: 'mix', code })) {
    code = _.padStart(_.random(0, 999999999999).toString(), 12, '0');
  }

  const id = await GetCounter('mix');
  const musics = mix.slice(9);

  if (musics.length % 2 !== 0) return;

  const mdata = [];

  for (let i = 0; i < musics.length; i += 2) {
    mdata.push({
      grade: musics[i + 1],
      id: musics[i],
    });
  }

  await DB.Insert<Mix>(data.refid, {
    collection: 'mix',
    version: 5,
    id,
    code,
    name: mix[1],
    creator: mix[2],
    param: `{ "dbVer" : "${mix[3]
      }", "gene" : { "params" : "{ \\"minorVer\\" : \\"${mix[4]
      }\\", \\"seed\\" : ${mix[5]} }", "ver" : "${mix[6]
      }" }, "musics" : ${JSON.stringify(mdata)}, "voxdj" : { "params" : "${mix[7]
      }", "ver" : "${mix[8]}" } }`,
    jacket: 0,
    tag: 1,
    likes: 0
  });
};

export const deleteMix = async (data: { refid: string, code: string }) => {
  await DB.Remove<Mix>(data.refid, { collection: 'mix', version: 5, code: data.code });
};