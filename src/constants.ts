import { Bird, MigrationNode, Achievement } from './types';

export const BIRDS: Bird[] = [
  {
    id: '1',
    name: '北极燕鸥',
    latinName: 'Sterna paradisaea',
    illustration: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [-40, 75], [-30, 60], [-20, 40], [-15, 20], [-10, 0], [-15, -20], [-20, -40], [-30, -60], [0, -70]
    ],
    silhouette: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在飞越太平洋',
    location: '太平洋中部',
    progress: 63,
    description: '北极燕鸥是世界上迁徙距离最长的动物，每年往返于北极和南极之间，跨越全球。',
    migrationRoute: '北极 - 太平洋 - 南极',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '一生飞行的距离相当于往返月球三次。',
      '在迁徙过程中，它们几乎可以一直待在空中。',
      '它们是地球上经历白昼时间最长的生物。'
    ],
    collected: true,
    isAdopted: true,
    backgroundType: 'ocean',
    shapeType: 'tern',
    flightStates: [
      { type: 'tern', label: '巡航模式', description: '利用上升气流进行长距离节能飞行。' },
      { type: 'falcon', label: '俯冲捕食', description: '发现水面鱼群，进入高速俯冲状态。' },
      { type: 'swallow', label: '低空掠影', description: '贴近海面飞行，躲避强风。' },
      { type: 'crane', label: '群体编队', description: '与同伴组成V字形，减少空气阻力。' },
      { type: 'default', label: '星际导航', description: '依靠星辰和地磁感应校准航向。' }
    ],
    dailyData: {
      distance: 420,
      altitude: 1200,
      speed: 45,
      totalDistance: 12400
    }
  },
  {
    id: '2',
    name: '丹顶鹤',
    latinName: 'Grus japonensis',
    illustration: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [130, 60], [125, 45], [120, 35], [116, 29]
    ],
    silhouette: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在鄱阳湖休整补给中',
    location: '江西 鄱阳湖',
    progress: 85,
    description: '丹顶鹤是东亚地区的文化象征，以其优雅的姿态和长寿的寓意而闻名。',
    migrationRoute: '西伯利亚 - 中国东部沿海',
    conservationStatus: '易危 (VU)',
    funFacts: [
      '它们的头顶红色皮肤是裸露的，兴奋时颜色会变深。',
      '丹顶鹤是高度社会化的鸟类，实行一夫一妻制。',
      '它们的鸣叫声可以传到几公里外。'
    ],
    collected: true,
    isAdopted: false,
    backgroundType: 'wetland',
    shapeType: 'crane',
    flightStates: [
      { type: 'crane', label: '优雅滑翔', description: '展开宽大双翼，在湿地上空盘旋。' },
      { type: 'stork', label: '涉水觅食', description: '在浅滩中漫步，寻找鱼虾。' },
      { type: 'swan', label: '鸣叫交流', description: '引颈长鸣，与同伴保持联系。' },
      { type: 'default', label: '静谧休憩', description: '单脚站立，进入深度节能状态。' },
      { type: 'tern', label: '警戒姿态', description: '感知周围威胁，随时准备起飞。' }
    ],
    dailyData: {
      distance: 0,
      altitude: 0,
      speed: 0,
      totalDistance: 2100
    }
  },
  {
    id: '3',
    name: '家燕',
    latinName: 'Hirundo rustica',
    illustration: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800',
    routePoints: [[100, 15], [110, 25], [116, 40]],
    silhouette: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '即将启程北归',
    location: '东南亚',
    progress: 0,
    description: '家燕是分布最广的燕子，常在人类建筑中筑巢，被视为春天的使者。',
    migrationRoute: '东南亚 - 中国北方',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们在飞行中捕食昆虫。',
      '家燕的尾巴分叉越长，对异性的吸引力越大。',
      '它们具有极强的导航能力，能回到去年的旧巢。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'tropical',
    shapeType: 'swallow',
    flightStates: [
      { type: 'swallow', label: '灵动穿梭', description: '在林间高速穿行，捕捉飞虫。' },
      { type: 'falcon', label: '极速冲刺', description: '为了躲避天敌，进入爆发飞行模式。' },
      { type: 'tern', label: '低空盘旋', description: '在水面上方低飞，寻找饮水机会。' },
      { type: 'default', label: '筑巢衔泥', description: '在建筑边缘停留，准备繁育后代。' },
      { type: 'knot', label: '集群迁徙', description: '成千上万只家燕汇聚，共同北迁。' }
    ],
    dailyData: {
      distance: 0,
      altitude: 0,
      speed: 0,
      totalDistance: 0
    }
  },
  {
    id: '4',
    name: '白鹤',
    latinName: 'Leucogeranus leucogeranus',
    illustration: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800',
    routePoints: [[140, 70], [125, 45], [116, 29]],
    silhouette: 'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在西伯利亚繁殖',
    location: '西伯利亚 雅库特',
    progress: 10,
    description: '白鹤是极度濒危的物种，其东部种群在西伯利亚繁殖，在鄱阳湖越冬。',
    migrationRoute: '西伯利亚 - 东北平原 - 鄱阳湖',
    conservationStatus: '极危 (CR)',
    funFacts: [
      '它们在迁徙途中非常依赖特定的湿地补给站。',
      '成年白鹤全身洁白，仅在飞行时可见黑色的初级飞羽。',
      '它们的叫声清脆如笛音。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'breeding',
    shapeType: 'crane',
    flightStates: [
      { type: 'crane', label: '高空巡航', description: '在2500米高空平稳飞行。' },
      { type: 'stork', label: '湿地觅食', description: '在泥滩中寻找植物根茎。' },
      { type: 'swan', label: '群体起飞', description: '同步振翅，形成壮观的白色云团。' },
      { type: 'default', label: '育雏守护', description: '在苔原巢穴旁警惕守护。' },
      { type: 'tern', label: '气流攀升', description: '利用热气流螺旋上升。' }
    ],
    dailyData: { distance: 120, altitude: 2500, speed: 60, totalDistance: 500 }
  },
  {
    id: '5',
    name: '斑尾塍鹬',
    latinName: 'Limosa lapponica',
    illustration: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [-150, 70], [-160, 40], [-170, 10], [180, -10], [175, -37]
    ],
    silhouette: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在跨越太平洋',
    location: '太平洋上空',
    progress: 45,
    description: '斑尾塍鹬保持着鸟类不间断飞行的最长纪录，能从阿拉斯加直飞新西兰。',
    migrationRoute: '阿拉斯加 - 太平洋 - 新西兰',
    conservationStatus: '近危 (NT)',
    funFacts: [
      '曾有一只斑尾塍鹬连续飞行了11天，航程超过1.2万公里。',
      '在长途飞行前，它们的内脏器官会萎缩以减轻重量。',
      '它们依靠星辰和地球磁场导航。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'ocean',
    shapeType: 'godwit',
    flightStates: [
      { type: 'godwit', label: '不间断飞行', description: '进入生理极限模式，持续振翅。' },
      { type: 'tern', label: '半脑睡眠', description: '在飞行中交替关闭左右脑休息。' },
      { type: 'falcon', label: '顺风加速', description: '利用喷射气流，时速可达100公里。' },
      { type: 'swallow', label: '能量代谢', description: '消耗体内脂肪，维持长途动力。' },
      { type: 'default', label: '终点冲刺', description: '感知新西兰海岸线，最后发力。' }
    ],
    dailyData: { distance: 1100, altitude: 3000, speed: 90, totalDistance: 5500 }
  },
  {
    id: '6',
    name: '阿穆尔隼',
    latinName: 'Falco amurensis',
    illustration: 'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在飞越印度洋',
    location: '印度洋海域',
    progress: 70,
    description: '阿穆尔隼是迁徙路线最长的猛禽之一，从东亚飞往南非越冬。',
    migrationRoute: '东亚 - 印度 - 印度洋 - 南非',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们会成群结队地飞越广阔的海洋。',
      '主要以昆虫为食，常在空中捕食。',
      '在印度那加兰邦，每年有数十万只阿穆尔隼在此集结。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=200',
    routePoints: [
      [120, 50], [110, 35], [94, 26], [70, 10], [40, -10], [25, -25]
    ],
    flightStates: [
      { type: 'falcon', label: '巡航模式', description: '保持高效的跨洋飞行姿态。' },
      { type: 'falcon', label: '高空盘旋', description: '利用上升气流节省体力。' }
    ],
    backgroundType: 'ocean',
    shapeType: 'falcon',
    dailyData: { distance: 800, altitude: 1500, speed: 70, totalDistance: 9000 }
  },
  {
    id: '7',
    name: '东方白鹳',
    routePoints: [[135, 50], [120, 33], [116, 29]],
    latinName: 'Ciconia boyciana',
    illustration: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在黄河三角洲停留',
    location: '山东 黄河口',
    progress: 55,
    description: '东方白鹳是国家一级保护动物，常在电线杆或高树上筑巢。',
    migrationRoute: '黑龙江 - 华北平原 - 长江中下游',
    conservationStatus: '濒危 (EN)',
    funFacts: [
      '它们没有鸣管，通过上下嘴喙撞击发出“哒哒”声交流。',
      '巢穴非常巨大，可以连续使用多年并不断扩建。',
      '被誉为“鸟类中的大熊猫”。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'stork', label: '优雅滑翔', description: '展开巨大的双翼，在气流中起舞。' },
      { type: 'stork', label: '筑巢姿态', description: '在高处守护家园。' }
    ],
    backgroundType: 'wetland',
    shapeType: 'stork',
    dailyData: { distance: 300, altitude: 800, speed: 50, totalDistance: 1500 }
  },
  {
    id: '8',
    name: '大天鹅',
    routePoints: [[105, 48], [118, 38], [111, 34]],
    latinName: 'Cygnus cygnus',
    illustration: 'https://images.unsplash.com/photo-1511823794984-b87716139b88?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1511823794984-b87716139b88?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在荣成天鹅湖越冬',
    location: '山东 荣成',
    progress: 95,
    description: '大天鹅是纯洁和高贵的象征，每年冬季从蒙古和西伯利亚飞往中国北方。',
    migrationRoute: '蒙古 - 内蒙古 - 黄河流域',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们飞行时常排成“一”字或“人”字形。',
      '全身羽毛洁白，嘴基部有明显的黄色斑块。',
      '是世界上飞得最高的鸟类之一，曾记录在8000米高空飞行。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1511823794984-b87716139b88?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'swan', label: '静谧游弋', description: '在湖面上优雅地滑行。' },
      { type: 'swan', label: 'V字编队', description: '与同伴协作，减少空气阻力。' }
    ],
    backgroundType: 'wintering',
    shapeType: 'swan',
    dailyData: { distance: 0, altitude: 0, speed: 0, totalDistance: 2800 }
  },
  {
    id: '9',
    name: '黑脸琵鹭',
    routePoints: [[122, 39], [120, 33], [120, 23], [110, 19]],
    latinName: 'Platalea minor',
    illustration: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在后海湾觅食',
    location: '香港 后海湾',
    progress: 80,
    description: '黑脸琵鹭因其扁平如琵琶的嘴喙而得名，是全球濒危的涉禽。',
    migrationRoute: '朝鲜半岛 - 中国东南沿海 - 越南',
    conservationStatus: '濒危 (EN)',
    funFacts: [
      '它们通过在水中左右扫动嘴喙来捕食小鱼虾。',
      '脸部裸露皮肤呈黑色，与洁白的羽毛形成鲜明对比。',
      '全球种群数量一度仅剩数百只，现已有所回升。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'spoonbill', label: '涉水觅食', description: '左右扫动独特的嘴喙。' },
      { type: 'spoonbill', label: '低空掠过', description: '在湿地上空轻盈飞行。' }
    ],
    backgroundType: 'wetland',
    shapeType: 'spoonbill',
    dailyData: { distance: 150, altitude: 500, speed: 40, totalDistance: 1200 }
  },
  {
    id: '10',
    name: '大红鹳',
    routePoints: [[36, -0.3], [36, -2.5]],
    latinName: 'Phoenicopterus roseus',
    illustration: 'https://images.unsplash.com/photo-1519066629447-267ffbb62d4b?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1519066629447-267ffbb62d4b?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在纳库鲁湖集结',
    location: '肯尼亚 纳库鲁湖',
    progress: 30,
    description: '大红鹳（火烈鸟）以其粉红色的羽毛和独特的滤食方式著称。',
    migrationRoute: '中亚 - 印度/东非',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们的粉红色来自于食物中的类胡萝卜素。',
      '睡觉时常单脚站立，以减少热量散失。',
      '雏鸟出生时是灰色的，两三年后才变红。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1519066629447-267ffbb62d4b?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'flamingo', label: '单脚站立', description: '经典的火烈鸟休息姿态。' },
      { type: 'flamingo', label: '粉红云团', description: '成群结队地在湖面起飞。' }
    ],
    backgroundType: 'tropical',
    shapeType: 'flamingo',
    dailyData: { distance: 200, altitude: 1000, speed: 55, totalDistance: 3000 }
  },
  {
    id: '11',
    name: '雪鸮',
    routePoints: [[-100, 70], [-90, 50], [-80, 45]],
    latinName: 'Bubo scandiacus',
    illustration: 'https://images.unsplash.com/photo-1506220926022-cc2c17377c67?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1506220926022-cc2c17377c67?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在北极苔原狩猎',
    location: '加拿大 北极圈',
    progress: 5,
    description: '雪鸮是北极苔原的标志性猛禽，具有极佳的视力和听力。',
    migrationRoute: '北极圈内游荡/南迁至温带',
    conservationStatus: '易危 (VU)',
    funFacts: [
      '它们是少数在白天活动的猫头鹰。',
      '雄性雪鸮随着年龄增长羽毛会变得越来越白。',
      '主要捕食旅鼠，食物短缺时会发生大规模南迁。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'owl', label: '静音飞行', description: '羽毛的特殊结构使其飞行无声。' },
      { type: 'owl', label: '雪地守望', description: '在苔原上搜寻猎物的踪迹。' }
    ],
    backgroundType: 'arctic',
    shapeType: 'owl',
    dailyData: { distance: 50, altitude: 200, speed: 35, totalDistance: 200 }
  },
  {
    id: '12',
    name: '游隼',
    routePoints: [[-110, 65], [-90, 30], [-70, 0], [-60, -30]],
    latinName: 'Falco peregrinus',
    illustration: 'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在城市高楼俯冲',
    location: '纽约 曼哈顿',
    progress: 40,
    description: '游隼是世界上飞行速度最快的动物，俯冲时速可超过300公里。',
    migrationRoute: '全球分布，高纬度种群长距离迁徙',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们已成功适应城市环境，在摩天大楼上筑巢。',
      '俯冲捕猎时，它们会紧闭鼻孔以防高压气流损伤肺部。',
      '是顶级掠食者，几乎没有天敌。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'falcon', label: '极速俯冲', description: '时速突破300公里的致命一击。' },
      { type: 'falcon', label: '城市巡航', description: '在摩天大楼间穿梭。' }
    ],
    backgroundType: 'default',
    shapeType: 'falcon',
    dailyData: { distance: 400, altitude: 4000, speed: 120, totalDistance: 4000 }
  },
  {
    id: '13',
    name: '大滨鹬',
    routePoints: [[170, 65], [120, 33], [130, -15], [120, -30]],
    latinName: 'Calidris tenuirostris',
    illustration: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800',
    silhouette: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在澳大利亚海滩',
    location: '澳洲 西海岸',
    progress: 100,
    description: '大滨鹬是长距离迁徙的鸻形目鸟类，依赖东亚-澳大利西亚迁徙路线。',
    migrationRoute: '西伯利亚 - 黄海 - 澳大利亚',
    conservationStatus: '极危 (CR)',
    funFacts: [
      '它们在黄海湿地进行高强度的能量补充。',
      '迁徙时常成千上万只集群飞行。',
      '栖息地的破坏是它们面临的最大威胁。'
    ],
    collected: false,
    isAdopted: false,
    avatar25d: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=200',
    flightStates: [
      { type: 'knot', label: '长途跋涉', description: '跨越万里的不间断飞行。' },
      { type: 'knot', label: '滩涂觅食', description: '在退潮后的海滩寻找能量。' }
    ],
    backgroundType: 'ocean',
    shapeType: 'knot',
    dailyData: { distance: 0, altitude: 0, speed: 0, totalDistance: 10000 }
  },
  {
    id: '14',
    name: '勺嘴鹬',
    latinName: 'Calidris pygmaea',
    illustration: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [175, 65], [140, 40], [120, 32], [110, 20], [100, 15]
    ],
    silhouette: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在江苏盐城湿地停歇',
    location: '江苏 盐城',
    progress: 60,
    description: '勺嘴鹬是世界上最稀有的鸟类之一，因其独特的勺状嘴部而得名。',
    migrationRoute: '俄罗斯远东 - 中国沿海 - 东南亚',
    conservationStatus: '极危 (CR)',
    funFacts: [
      '全球仅存约数百对。',
      '它们的嘴部形状是为了在泥滩中更有效地滤食。',
      '江苏盐城是它们迁徙途中最重要的“中转站”。'
    ],
    collected: true,
    isAdopted: true,
    backgroundType: 'wetland',
    shapeType: 'spoonbill',
    flightStates: [
      { type: 'spoonbill', label: '滩涂觅食', description: '用勺状嘴在泥水中扫动。' },
      { type: 'tern', label: '快速飞行', description: '在海岸线低空疾驰。' }
    ],
    dailyData: { distance: 200, altitude: 300, speed: 40, totalDistance: 4500 }
  },
  {
    id: '15',
    name: '黑颈鹤',
    latinName: 'Grus nigricollis',
    illustration: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [90, 35], [95, 30], [102, 27], [104, 26]
    ],
    silhouette: 'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在纳帕海越冬',
    location: '云南 香格里拉',
    progress: 90,
    description: '黑颈鹤是世界上唯一生长、繁衍在高原的鹤类。',
    migrationRoute: '青藏高原 - 云贵高原',
    conservationStatus: '近危 (NT)',
    funFacts: [
      '它们被称为“高原神鸟”。',
      '迁徙时会飞越海拔超过6000米的山口。',
      '它们对栖息地的高原湿地环境非常挑剔。'
    ],
    collected: true,
    isAdopted: false,
    backgroundType: 'grassland',
    shapeType: 'crane',
    flightStates: [
      { type: 'crane', label: '高原翱翔', description: '在稀薄的空气中平稳滑行。' },
      { type: 'default', label: '静谧守望', description: '在雪山下的湖边漫步。' }
    ],
    dailyData: { distance: 50, altitude: 4500, speed: 45, totalDistance: 800 }
  },
  {
    id: '16',
    name: '大杜鹃',
    latinName: 'Cuculus canorus',
    illustration: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [116, 40], [100, 25], [80, 15], [60, 5], [40, -5], [35, -15]
    ],
    silhouette: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '正在飞越印度洋',
    location: '印度洋上空',
    progress: 75,
    description: '大杜鹃以其“布谷”声和巢寄生行为闻名，部分种群会进行跨洋长途迁徙。',
    migrationRoute: '东亚 - 印度 - 东非',
    conservationStatus: '无危 (LC)',
    funFacts: [
      '它们会不间断地飞越数千公里的海洋。',
      '北京的大杜鹃会飞往东南非越冬。',
      '它们是精准的导航大师。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'ocean',
    shapeType: 'swallow',
    flightStates: [
      { type: 'swallow', label: '跨洋飞行', description: '在广阔的海面上持续振翅。' },
      { type: 'falcon', label: '极速突围', description: '穿过热带气旋区域。' }
    ],
    dailyData: { distance: 600, altitude: 2000, speed: 55, totalDistance: 12000 }
  },
  {
    id: '17',
    name: '黄胸鹀',
    latinName: 'Emberiza aureola',
    illustration: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [100, 60], [110, 45], [115, 30], [110, 20], [105, 15]
    ],
    silhouette: 'https://images.unsplash.com/photo-1444464666168-49d633b867ad?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在华南农田觅食',
    location: '广东 广州',
    progress: 80,
    description: '黄胸鹀（禾花雀）曾是常见鸟类，因过度捕猎现已极度濒危。',
    migrationRoute: '西伯利亚 - 中国 - 东南亚',
    conservationStatus: '极危 (CR)',
    funFacts: [
      '短短几十年内从“无危”变为“极危”。',
      '它们喜欢在稻田中集群活动。',
      '雄鸟在繁殖季节有鲜艳的黄色胸羽。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'grassland',
    shapeType: 'swallow',
    flightStates: [
      { type: 'swallow', label: '田间穿梭', description: '在稻浪中轻盈跳跃。' },
      { type: 'default', label: '集群迁徙', description: '成百上千只同伴共同南下。' }
    ],
    dailyData: { distance: 150, altitude: 800, speed: 35, totalDistance: 6000 }
  },
  {
    id: '18',
    name: '小青脚鹬',
    latinName: 'Tringa guttifer',
    illustration: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    avatar25d: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800',
    routePoints: [
      [142, 53], [121, 32], [110, 15], [102, 5]
    ],
    silhouette: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=800&sat=-100',
    status: '在泰国红树林越冬',
    location: '泰国 曼谷湾',
    progress: 95,
    description: '小青脚鹬是全球最濒危的鸻形目鸟类之一，腿部呈明显的青灰色。',
    migrationRoute: '萨哈林岛 - 中国沿海 - 东南亚',
    conservationStatus: '濒危 (EN)',
    funFacts: [
      '它们常与青脚鹬混群。',
      '全球种群数量估计不足1500只。',
      '它们对滨海湿地的完整性高度依赖。'
    ],
    collected: false,
    isAdopted: false,
    backgroundType: 'wetland',
    shapeType: 'godwit',
    flightStates: [
      { type: 'godwit', label: '滨海巡航', description: '沿着海岸线寻找合适的滩涂。' },
      { type: 'default', label: '红树林栖息', description: '在潮间带的树根间躲避天敌。' }
    ],
    dailyData: { distance: 300, altitude: 1000, speed: 45, totalDistance: 5000 }
  }
];

export const MIGRATION_NEWS = [
  {
    id: 'n1',
    title: '北极燕鸥首批先遣队已抵太平洋',
    date: '2026-04-05',
    summary: '根据最新的卫星追踪数据显示，首批北极燕鸥已成功跨越赤道，进入太平洋中部海域。',
    source: '全球候鸟追踪中心'
  },
  {
    id: 'n2',
    title: '鄱阳湖湿地水位回升，利于候鸟栖息',
    date: '2026-04-04',
    summary: '近期降雨使得鄱阳湖水位趋于稳定，为即将北迁的丹顶鹤等水鸟提供了充足的食物来源。',
    source: '湿地保护协会'
  },
  {
    id: 'n3',
    title: '气候变化影响家燕迁徙时间',
    date: '2026-04-03',
    summary: '研究表明，由于全球气温升高，家燕的北迁时间较往年提前了约5天。',
    source: '自然科学杂志'
  }
];

export const MIGRATION_NODES: MigrationNode[] = [
  {
    id: 'n1',
    name: '北极繁殖地',
    type: 'breeding',
    description: '夏季的北极拥有丰富的昆虫资源，是理想的育雏场所。这里是北极燕鸥、白鹤等多种候鸟的生命起点。',
    threats: '气候变暖导致永久冻土融化，改变了原有的生态结构。',
    images: [
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '这是北极燕鸥的出生地，也是它们每年跨越半个地球也要回归的繁育乐园。',
    lat: 75,
    lng: -40
  },
  {
    id: 'n2',
    name: '黄海湿地',
    type: 'stopover',
    description: '东亚-澳大利西亚迁徙路线上的关键补给站。大滨鹬、东方白鹳等在此停歇觅食，补充能量。',
    threats: '工业化围垦导致滩涂面积急剧减少，食物来源受限。',
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '对于丹顶鹤和东方白鹳来说，这里是漫长旅途中不可或缺的“能量加油站”。',
    lat: 33,
    lng: 120
  },
  {
    id: 'n3',
    name: '南极越冬地',
    type: 'wintering',
    description: '在北半球严冬时，这里正是极昼，食物充足。北极燕鸥在此度过漫长的南半球夏季。',
    threats: '海洋酸化和过度捕捞磷虾威胁着整个南极食物链。',
    images: [
      'https://images.unsplash.com/photo-1516939884455-1445c8652f83?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '北极燕鸥在这里享受永恒的白昼，避开北半球的严寒。',
    lat: -70,
    lng: 0
  },
  {
    id: 'n4',
    name: '鄱阳湖',
    type: 'wintering',
    description: '中国最大的淡水湖，是白鹤、丹顶鹤等珍稀候鸟最重要的越冬地。',
    threats: '枯水期提前和非法捕捞。',
    images: [
      'https://images.unsplash.com/photo-1620694563886-c3a80ec55f41?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '这是丹顶鹤最重要的越冬家园，每年有大量的鹤群在此集结。',
    lat: 29,
    lng: 116
  },
  {
    id: 'n5',
    name: '纳库鲁湖',
    type: 'stopover',
    description: '肯尼亚著名的碱性湖泊，以成千上万的大红鹳（火烈鸟）而闻名。',
    threats: '水质污染和水位波动。',
    images: [
      'https://images.unsplash.com/photo-1519066629447-267ffbb62d4b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '大红鹳在这里滤食藻类，补充粉红色羽毛所需的色素。',
    lat: -0.3,
    lng: 36
  },
  {
    id: 'n6',
    name: '阿拉斯加北坡',
    type: 'breeding',
    description: '斑尾塍鹬等涉禽的繁殖地，夏季光照充足。',
    threats: '石油开采活动干扰。',
    images: [
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '斑尾塍鹬在这里孕育下一代，准备开始跨越太平洋的壮举。',
    lat: 70,
    lng: -150
  },
  {
    id: 'n7',
    name: '新西兰米兰德',
    type: 'wintering',
    description: '斑尾塍鹬跨越太平洋后的终点站，拥有广阔的滩涂。',
    threats: '外来物物种入侵和海平面上升。',
    images: [
      'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '这是斑尾塍鹬长途飞行后的避风港，它们将在此休养生息。',
    lat: -37,
    lng: 175
  },
  {
    id: 'n8',
    name: '那加兰集结地',
    type: 'stopover',
    description: '印度东北部，阿穆尔隼在飞越印度洋前的最后补给站。',
    threats: '历史上的大规模捕猎（现已受保护）。',
    images: [
      'https://images.unsplash.com/photo-1535083315277-3f5ba044c12d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '阿穆尔隼在这里集结，准备迎接飞越印度洋的极限挑战。',
    lat: 26,
    lng: 94
  },
  {
    id: 'n9',
    name: '盐城湿地',
    type: 'stopover',
    description: '中国黄海沿岸最重要的湿地，是勺嘴鹬等鸻鹬类迁徙的关键停歇站。',
    threats: '围垦和互花米草入侵。',
    images: [
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '勺嘴鹬在此换羽并补充能量，为接下来的南迁做准备。',
    lat: 33.5,
    lng: 120.5
  },
  {
    id: 'n10',
    name: '纳帕海',
    type: 'wintering',
    description: '香格里拉的高原季节性湖泊，是黑颈鹤在横断山区最重要的越冬地。',
    threats: '旅游开发干扰和水域面积缩小。',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '黑颈鹤在这里度过寒冷的冬季，直到春天返回繁殖地。',
    lat: 27.8,
    lng: 99.7
  },
  {
    id: 'n11',
    name: '萨哈林岛',
    type: 'breeding',
    description: '俄罗斯远东地区的岛屿，拥有原始的森林和湿地，是小青脚鹬的繁殖地。',
    threats: '油气开发和森林砍伐。',
    images: [
      'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1517783999520-f068d7431a60?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '小青脚鹬在这里筑巢繁育，它们的生命从这片寒冷的土地开始。',
    lat: 53.0,
    lng: 142.0
  },
  {
    id: 'n12',
    name: '曼谷湾',
    type: 'wintering',
    description: '泰国的红树林和滩涂，是多种候鸟在东南亚的重要越冬场所。',
    threats: '城市扩张和水质污染。',
    images: [
      'https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=800'
    ],
    birdRelationship: '勺嘴鹬和小青脚鹬在这里度过冬季，享受热带的丰富食物。',
    lat: 13.5,
    lng: 100.5
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: '飞行1000公里',
    icon: 'Wind',
    description: '累计飞行距离超过1000公里',
    unlocked: true
  },
  {
    id: 'a2',
    title: '穿越3个国家',
    icon: 'Globe',
    description: '旅程跨越了3个不同的国家',
    unlocked: true
  },
  {
    id: 'a3',
    title: '湿地守护者',
    icon: 'ShieldCheck',
    description: '集齐3种水鸟图鉴',
    unlocked: false
  }
];
