/* Original game content. Personal dates and media are deliberately excluded from this public file. */
window.ODYSSEY_DATA = (() => {
const mfa='https://cs.mfa.gov.cn/zggmcgx/cgqzapecswlxk/ylb/202607/t20260716_11984014.html', eu='https://home-affairs.ec.europa.eu/policies/schengen/schengen-area_en', euVisa='https://www.eeas.europa.eu/china/travel-study_en';
const schengen=[['at','奥地利',16.37,48.21],['be','比利时',4.35,50.85],['bg','保加利亚',23.32,42.70],['hr','克罗地亚',15.98,45.81],['cz','捷克',14.42,50.08],['dk','丹麦',12.57,55.68],['ee','爱沙尼亚',24.75,59.44],['fi','芬兰',24.94,60.17],['fr','法国',2.35,48.86],['de','德国',13.40,52.52],['gr','希腊',23.73,37.98],['hu','匈牙利',19.04,47.50],['is','冰岛',-21.94,64.15],['it','意大利',12.5,41.90],['lv','拉脱维亚',24.10,56.95],['li','列支敦士登',9.52,47.14],['lt','立陶宛',25.28,54.69],['lu','卢森堡',6.13,49.61],['mt','马耳他',14.51,35.90],['nl','荷兰',4.90,52.37],['no','挪威',10.75,59.91],['pl','波兰',21.01,52.23],['pt','葡萄牙',-9.14,38.72],['ro','罗马尼亚',26.10,44.43],['sk','斯洛伐克',17.11,48.15],['si','斯洛文尼亚',14.51,46.06],['es','西班牙',-3.70,40.42],['se','瑞典',18.07,59.33],['ch','瑞士',7.45,46.95]].map(([id,name,lon,lat])=>({id,name,lon,lat,type:'schengen',source:euVisa,region:'欧洲',note:'中国普通护照通常须持有效申根签证；英国学生签证不等于申根签证。另核对入境次数、停留天数和有效期。'}));
const visa=[
 ...[['al','阿尔巴尼亚',19.82,41.33,'欧洲'],['rs','塞尔维亚',20.45,44.79,'欧洲'],['ge','格鲁吉亚',44.79,41.72,'亚洲'],['am','亚美尼亚',44.51,40.18,'亚洲'],['az','阿塞拜疆',49.87,40.41,'亚洲'],['kz','哈萨克斯坦',71.43,51.17,'亚洲'],['uz','乌兹别克斯坦',69.24,41.31,'亚洲'],['ae','阿联酋',54.38,24.45,'亚洲'],['qa','卡塔尔',51.53,25.29,'亚洲'],['my','马来西亚',101.69,3.14,'亚洲'],['mv','马尔代夫',73.51,4.18,'亚洲'],['fj','斐济',178.45,-18.14,'大洋洲'],['ws','萨摩亚',-171.75,-13.83,'大洋洲'],['sc','塞舌尔',55.45,-4.62,'非洲'],['bb','巴巴多斯',-59.62,13.10,'美洲'],['bs','巴哈马',-77.34,25.05,'美洲'],['ag','安提瓜和巴布达',-61.85,17.13,'美洲'],['dm','多米尼克',-61.39,15.30,'美洲'],['gd','格林纳达',-61.75,12.05,'美洲'],['sm','圣马力诺',12.46,43.94,'欧洲'],['by','白俄罗斯',27.56,53.90,'欧洲']].map(([id,name,lon,lat,region])=>({id,name,lon,lat,region,type:'free',source:mfa,note:'外交部互免协定列普通护照。短期旅游前核对停留期、入境手续和转机政策；并非保证入境。'})),
 {id:'sg',name:'新加坡',lon:103.85,lat:1.29,region:'亚洲',type:'free',source:'https://www.ica.gov.sg/about-ica/news-and-publications/media-room/mutual-30-day-visa-exemption-arrangement-between-singapore-and-the-people-s-republic-of-china',note:'普通护照短期免签最多30天，仍需核查入境条件。'},
 {id:'tr',name:'土耳其',lon:28.98,lat:41.01,region:'欧亚',type:'free',source:'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa/default.en.mfa',note:'自2026年1月2日起，中国普通护照免签，每180天内最多90天。'},
 {id:'np',name:'尼泊尔',lon:85.32,lat:27.72,region:'亚洲',type:'arrival',source:'https://immigration.gov.np/eta-visa-nepal/',note:'符合条件可落地办理旅游签证；中国籍游客可适用免签证费安排。'},
 {id:'vn',name:'越南',lon:105.85,lat:21.03,region:'亚洲',type:'electronic',source:'https://evisa.gov.vn/',note:'可申请电子签，最长90天（单次或多次），须提前获批。'},
 {id:'mx',name:'墨西哥',lon:-99.13,lat:19.43,region:'美洲',type:'conditional',source:'https://embamex.sre.gob.mx/irlanda/index.php/visas',note:'持符合规定的有效英国/申根等签证可能免办墨西哥签证。英国学生电子签证/临时居留证明能否适用须由墨方使馆与承运人核实；不自动解锁。'},
 ...schengen
];
const baus=[
 {id:'bau-main',name:'魏玛包豪斯主楼',en:'Bauhaus University Main Building',chapter:'魏玛 · 1919–1925',city:'Weimar',lon:11.329,lat:50.973,year:'1904–1911',architect:'Henry van de Velde',model:'main',source:'https://www.uni-weimar.de/en/university/profile/unesco-world-heritage/main-building/',task:'观察工作室采光与建筑立面。'},
 {id:'bau-horn',name:'角屋实验住宅',en:'Haus am Horn',chapter:'魏玛 · 1919–1925',city:'Weimar',lon:11.342,lat:50.974,year:'1923',architect:'Georg Muche',model:'horn',source:'https://www.klassik-stiftung.de/en/haus-am-horn/',task:'记录现代居住空间的组织方式。'},
 {id:'bau-dessau',name:'德绍包豪斯校舍',en:'Bauhaus Dessau',chapter:'德绍 · 1925–1932',city:'Dessau',lon:12.228,lat:51.839,year:'1925–1926',architect:'Walter Gropius',model:'dessau',source:'https://bauhaus-dessau.de/en/visit/tickets/',task:'拍摄玻璃幕墙与交通连廊。'},
 {id:'bau-masters',name:'大师住宅',en:'Masters’ Houses',chapter:'德绍 · 1925–1932',city:'Dessau',lon:12.220,lat:51.844,year:'1925–1926',architect:'Walter Gropius',model:'masters',source:'https://bauhaus-dessau.de/en/venues/masters-houses/',task:'观察体块组合与工作室。'},
 {id:'bau-torten',name:'特尔滕住宅区',en:'Törten Estate',chapter:'德绍 · 1925–1932',city:'Dessau',lon:12.235,lat:51.806,year:'1926–1928',architect:'Walter Gropius',model:'torten',source:'https://bauhaus-dessau.de/en/venues/dessau-toerten-housing-estate/',task:'寻找标准化建设和日常生活的关系。'},
 {id:'bau-archive',name:'柏林包豪斯档案馆',en:'Bauhaus-Archiv',chapter:'柏林 · 后续传承',city:'Berlin',lon:13.355,lat:52.507,year:'1979',architect:'Walter Gropius / TAC；后续改编',model:'archive',source:'https://www.bauhaus.de/en/about-us/architecture-building/',task:'观察折板屋顶。参观前核对开放及临时展馆。'}
];
const snow=[
 {id:'ski-brevent',name:'Brévent',chapter:'欧洲 · 法国',city:'Chamonix',lon:6.84,lat:45.93,model:'snow',metric:'2,525 m · 缆车站',source:'https://domaineschamonix.montblancnaturalresort.com/en/acces-et-plans/brevent',task:'记录滑雪日期、雪道名称和官方难度。'},
 {id:'ski-hirafu',name:'Grand HIRAFU',chapter:'日本 · 北海道',city:'Niseko',lon:140.70,lat:42.86,model:'snow',metric:'雪道坡度与长度见官方图',source:'https://www.niseko.ne.jp/en/map/grand-hirafu/',task:'记录真实雪道与等级。'},
 {id:'ski-whistler',name:'Whistler Blackcomb',chapter:'北美 · 加拿大',city:'Whistler',lon:-122.95,lat:50.12,model:'snow',metric:'最高缆车可达 2,284 m',source:'https://www.whistlerblackcomb.com/the-mountain/about-the-mountain/trail-maps.aspx',task:'记录实滑雪道。'},
 {id:'ski-coronet',name:'Coronet Peak',chapter:'新西兰 · 皇后镇',city:'Queenstown',lon:168.74,lat:-44.93,model:'snow',metric:'垂直落差 462 m · 41 条雪道',source:'https://www.coronetpeak.co.nz/mountain-info',task:'记录实际到访，不能仅凭皇后镇旅行解锁。'},
 {id:'ski-china',name:'崇礼雪场章节',chapter:'中国 · 河北',city:'崇礼',lon:115.28,lat:40.97,model:'snow',metric:'待选择具体雪场',source:'',task:'添加真实雪场后再记录雪道。'}
];
return {schengen,visa,baus,snow,eu,mfa,verified:'2026-12-31'};
})();
