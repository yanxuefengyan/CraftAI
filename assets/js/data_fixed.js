const heritageProjects = [
  {
    id: 'paper-cutting',<br />    name: '剪纸艺术',
    category: '剪纸',
    difficulty: 2,
    duration: '约60分钟',<br />    coverImage: './assets/images/paper-cutting-cover.svg',
    description: '剪纸是中国最古老的民间艺术之一，一把剪刀、一张红纸，就能剪出万千世界。',<br />    history: '剪纸艺术起源于汉代，发展于唐宋，盛于明清。早在纸发明之前，古人就用金箔、皮革、绢帛等材料剪刻纹样。造纸术发明后，剪纸艺术逐渐在民间普及，成为中国民间艺术的瑰宝。',
    materials: ['红色宣纸（15cm×15cm）', '尖头剪刀', '铅笔', '橡皮擦', '垫板', '订书机或夹子'],
    steps: [
      {
        id: 1,
        title: '准备材料与折叠',<br />        description: '将正方形红纸沿对角线对折一次，形成一个大三角形。再将这个大三角形沿中线对折第二次，得到一个小三角形。这就是剪纸的基本折叠方式——"对角折叠法"。

折叠时，用拇指和食指捏住纸张的尖角，另一只手沿对角线慢慢折叠。确保两边完全对齐，否则最终剪出的图案会不对称。

折叠完成后，用指甲或硬币沿折痕刮压几次，让折痕更加明显，便于后续剪刻。',
        tips: [
          '选择质地较薄、均匀的红纸，剪纸效果更好',<br />          '宣纸比普通打印纸更适合初学者',
          '折叠时用力均匀，折痕才会整齐',<br />          '边缘要对齐后再压实，这是对称图案的关键'
        ],
        commonMistakes: [
          {
            mistake: '折叠方向错误',<br />            solution: '确保每次都是沿对角线折叠，尖角对尖角'
          },
          {
            mistake: '折叠后边缘没对齐',<br />            solution: '用订书机暂时固定折叠处，再进行后续操作'
          },
          {
            mistake: '折痕太轻看不清',<br />            solution: '用指甲反复刮压，或用硬币辅助压痕'
          }
        ],
        materials: ['红色宣纸', '垫板', '订书机（可选）'],<br />        image: './assets/images/paper-cutting-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '设计并绘制纹样',<br />        description: '在折叠好的纸上用铅笔轻轻画出你想要的图案。对于初学者，建议从简单的几何纹样开始，如月牙纹、锯齿纹、花瓣纹等。

画图时要注意：
1. 图案要连贯，不能有断开的线条
2. 避免画太大的内部镂空
3. 图案应距离折叠边缘约5mm，防止剪刻时散架

建议初学者先在草稿纸上练习几次，熟悉后再画到红纸上。',
        tips: [
          '初学者从简单的圆形、三角形组合开始',<br />          '图案线条要流畅，避免尖锐的拐角',
          '画错可以轻轻用橡皮擦掉，不要用力搓纸',<br />          '先画轮廓，再添加内部细节'
        ],
        commonMistakes: [
          {
            mistake: '图案画得太满',<br />            solution: '内部镂空部分要留有连接点，否则剪完后会散开'
          },
          {
            mistake: '线条太用力',<br />            solution: '铅笔痕迹太重会印到纸的正面，用力要轻'
          },
          {
            mistake: '画了封闭图形',<br />            solution: '剪纸内部不需要完全封闭，用点状或短线表示即可'
          }
        ],
        materials: ['铅笔', '橡皮擦'],<br />        image: './assets/images/paper-cutting-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '沿线条剪刻',<br />        description: '这是剪纸最核心的步骤。需要用尖头剪刀沿着铅笔画的线条仔细剪刻。

剪刻技巧：
1. 先从内部的精细部分开始，最后剪外轮廓
2. 剪尖角时不要直接拐弯，而是在尖点处先剪一个小三角
3. 转动纸张而不是转动剪刀，这样更容易控制方向
4. 保持剪刀与纸面垂直，剪出的边缘才会平整

如果剪错了，不要慌张。小的失误可以用胶水修补，大的失误可以考虑重新开始。',
        tips: [
          '先内后外，先小后大，先细后粗',<br />          '剪细小部分时可以让剪刀倾斜，便于看清线条',
          '每剪完一段就停下来检查是否偏离线条',<br />          '手要稳，剪刀不要张太大'
        ],
        commonMistakes: [
          {
            mistake: '剪刀张太大剪过头',<br />            solution: '把剪刀口张到刚好能剪纸的大小，不要过大'
          },
          {
            mistake: '剪到一半剪断了连接处',<br />            solution: '提前在连接处用订书钉固定，剪完再取下'
          },
          {
            mistake: '边缘剪得坑坑洼洼',<br />            solution: '保持剪刀垂直于纸面，匀速剪裁'
          },
          {
            mistake: '剪刀把纸压变形',<br />            solution: '选用锋利的新剪刀，钝剪刀容易压纸'
          }
        ],
        materials: ['尖头剪刀'],<br />        image: './assets/images/paper-cutting-step3.svg',
        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '展开与装裱',<br />        description: '剪完后，轻轻地将纸张从折痕处展开。展开时要轻柔、缓慢，特别是对于精细的图案，用力过猛可能会拉断细小的连接处。

展开的顺序：
1. 先轻轻拉开一个小口检查
2. 如果没问题，从中心向四周慢慢打开
3. 遇到阻力时停下来检查是否有粘连
4. 全部展开后，用手指轻轻抚平折痕

想要保存得更久，可以进行装裱。简单的方法是用透明胶带贴在背面上蜡纸，用相框装起来。',
        tips: [
          '展开时从中心向四周轻轻打开，不要从边缘拉扯',<br />          '如果展开困难，可以先把折痕吹点水蒸气软化',
          '夹在厚书中压24小时可以让剪纸更平整',<br />          '装裱时用UV防护玻璃框可以防止褪色'
        ],
        commonMistakes: [
          {
            mistake: '展开时拉断了细枝',<br />            solution: '用牙签或镊子小心分离粘连的部分'
          },
          {
            mistake: '展开后发现剪错了',<br />            solution: '可以将错就错，创意地修改图案'
          },
          {
            mistake: '折痕太明显影响美观',<br />            solution: '用蒸汽熨斗低温熨烫（隔着布），但要小心'
          },
          {
            mistake: '时间久了褪色',<br />            solution: '避免阳光直射，用防紫外线的相框'
          }
        ],
        materials: [],
        image: './assets/images/paper-cutting-step4.svg',<br />        illustration: 'step4-diagram'
      }
    ]
  },
  {
    id: 'bamboo-weaving',<br />    name: '竹编工艺',
    category: '竹编',
    difficulty: 3,
    duration: '约120分钟',<br />    coverImage: './assets/images/bamboo-cover.svg',
    description: '竹编是用竹子编织成各种器物的传统技艺，从简单的杯垫到精美的竹篮，尽显匠人智慧。',<br />    history: '竹编技艺在中国已有数千年历史。浙江余姚河姆渡遗址出土的竹编文物证明，早在新石器时代，我们的祖先就已经掌握了竹编技术。竹编不仅是实用的生活器具，更是精美的艺术品。',
    materials: ['竹篾（宽3mm，长60cm）×12根', '竹篾（宽5mm，长60cm）×12根', '竹篾（宽2mm，长40cm）×24根', '尖头剪刀', '直尺', '文具夹', '砂纸'],
    steps: [
      {
        id: 1,
        title: '准备竹篾与浸泡处理',<br />        description: '竹篾是竹编的基础材料，需要提前进行处理。

处理步骤：
1. 用直尺和剪刀将竹条裁剪成需要的长度（编织杯垫需要40cm左右）
2. 将竹篾放入温水中浸泡30分钟，增加柔韧性
3. 浸泡后取出，用干布擦干表面水分
4. 用砂纸轻轻打磨竹篾表面，去除毛刺
5. 将竹篾两端修剪成尖状，方便后续穿插

注意：浸泡时间不要太长，否则竹篾会太软不好编织。',
        tips: [
          '选择色泽均匀、无虫眼的竹篾',<br />          '浸泡时水温不要太高，温水即可',
          '竹篾要粗细均匀，否则编织面会不平整',<br />          '浸泡后立即使用，不要长时间放置'
        ],
        commonMistakes: [
          {
            mistake: '竹篾太硬容易断裂',<br />            solution: '增加浸泡时间，或用热水浸泡'
          },
          {
            mistake: '竹篾太软不好操作',<br />            solution: '减少浸泡时间，或只在需要弯曲的部分沾水'
          },
          {
            mistake: '毛刺扎手',<br />            solution: '戴手套操作，或用砂纸仔细打磨'
          },
          {
            mistake: '长度不一致',<br />            solution: '用直尺量好尺寸，一次性裁剪所有竹篾'
          }
        ],
        materials: ['竹篾', '尖头剪刀', '直尺', '砂纸', '温水'],<br />        image: './assets/images/bamboo-weaving-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '排列经篾',<br />        description: '经篾是竹编的骨架，决定了成品的基本形状和大小。

排列方法：
1. 先取6根细竹篾作为经篾，平行排列在桌面上
2. 经篾之间的间距要均匀（建议间距约1.5cm）
3. 用文具夹暂时固定经篾的两端，防止滑动
4. 确保经篾排列整齐，可以用直尺检查
5. 如果想编方形的杯垫，确保经篾垂直排列

初学者建议从简单的方形杯垫开始，熟练后再尝试圆形或更复杂的形状。',
        tips: [
          '经篾数量根据成品大小调整，杯子垫约8-10根',<br />          '经篾之间间距要均匀，否则成品会歪斜',
          '用夹子固定四角，操作时不容易散开',<br />          '可以在桌面上贴双面胶帮助固定'
        ],
        commonMistakes: [
          {
            mistake: '经篾排列歪斜',<br />            solution: '每排完一根就检查垂直度，用尺子对齐'
          },
          {
            mistake: '经篾滑动移位',<br />            solution: '用多个夹子从不同方向固定'
          },
          {
            mistake: '间距不均匀',<br />            solution: '可以预先在桌面上画好间距标记线'
          },
          {
            mistake: '经篾数量不够',<br />            solution: '提前数好需要的数量，一次性准备好'
          }
        ],
        materials: ['竹篾（细）', '文具夹', '直尺'],<br />        image: './assets/images/bamboo-weaving-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '挑压编织技法',<br />        description: '这是竹编的核心技法——"挑一压一"编织法。

编织步骤：
1. 取一根纬篾（横向的竹篾），从经篾的一端开始
2. 将纬篾从经篾下方穿过，然后向上挑起下一根经篾
3. 交替进行：压过一根、挑起一根，形成棋盘格纹路
4. 每编完一根纬篾，用手指或工具将竹篾推紧
5. 推到经篾边缘后，剪断多余的纬篾
6. 继续编织下一行，方向与上一行交替

关键点：力道要均匀，每根竹篾之间的松紧度要一致。',
        tips: [
          '挑压交替要规律，形成整齐的棋盘格',<br />          '每编完一根都要推紧后再继续',
          '力度要均匀，不要拉断竹篾',<br />          '纬篾两端可以藏在编织层中，更美观'
        ],
        commonMistakes: [
          {
            mistake: '挑压顺序搞错',<br />            solution: '记住口诀："挑起压下，压下挑起"，保持规律'
          },
          {
            mistake: '竹篾拉得太紧变形',<br />            solution: '力度适中，能固定即可，不要过度拉紧'
          },
          {
            mistake: '纬篾编歪了',<br />            solution: '每编完一根就检查是否与边缘对齐'
          },
          {
            mistake: '收尾处露出竹篾头',<br />            solution: '将竹篾头弯折藏入编织缝隙中'
          }
        ],
        materials: ['竹篾（细）'],<br />        image: './assets/images/bamboo-weaving-step3.svg',
        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '收边整理与成品处理',<br />        description: '编织到所需大小后，需要进行收边处理，让成品更加美观耐用。

收边步骤：
1. 先将超出经篾的纬篾部分剪断
2. 将边缘的经篾向内弯折
3. 用胶水或细铁丝将经篾固定在背面
4. 修剪掉突出的部分
5. 用砂纸轻轻打磨成品边缘，去除毛刺
6. 可以涂抹一层桐油或清漆，增加防水性和光泽

完成后，一个精美的竹编杯垫就大功告成了！',
        tips: [
          '收边时竹篾要修剪整齐，不要留毛刺',<br />          '弯折处可以用指甲刮出折痕，更容易弯曲',
          '涂抹桐油可以防腐防潮，延长使用寿命',<br />          '成品用湿布擦拭即可清洁，不要泡水'
        ],
        commonMistakes: [
          {
            mistake: '收边处容易散开',<br />            solution: '用胶水或细铁丝加固，确保固定牢固'
          },
          {
            mistake: '边缘粗糙扎手',<br />            solution: '用细砂纸仔细打磨，再用布擦拭光滑'
          },
          {
            mistake: '成品变形不平整',<br />            solution: '压重物平放24小时，让其自然定型'
          },
          {
            mistake: '泡水后发霉',<br />            solution: '竹制品不要长时间泡水，刷完后及时晾干'
          }
        ],
        materials: ['剪刀', '砂纸', '胶水', '桐油（可选）'],<br />        image: './assets/images/bamboo-weaving-step4.svg',
        illustration: 'step4-diagram'
      }
    ]
  },
  {
    id: 'tie-dye',<br />    name: '扎染技艺',
    category: '扎染',
    difficulty: 2,
    duration: '约90分钟',<br />    coverImage: './assets/images/tiedye-cover.svg',
    description: '扎染是一种古老的染色工艺，通过捆扎、折叠、夹等手法使布料产生独特的花纹。',<br />    history: '扎染古称"绞缬"，起源于秦汉时期，盛于唐代。唐玄宗时期，绞缬罗是宫廷贵族的时尚之选。大理白族扎染、四川自贡扎染都是国家级非物质文化遗产。',
    materials: ['白色纯棉方巾（30cm×30cm）', '植物染料（靛蓝或活性染料）', '橡皮筋（粗细各一包）', '塑料夹子', '一次性手套', '塑料盆（2个）', '盐（固色用）', '熨斗'],
    steps: [
      {
        id: 1,
        title: '布料预处理与设计图案',<br />        description: '扎染的第一步是选择和预处理布料。

布料选择：
1. 纯棉、麻、丝等天然纤维最适合，染色效果最好
2. 新布料要先洗去浆料和化学处理剂
3. 布料越厚，图案越清晰；布料越薄，渐变效果越好

设计图案：
1. 根据想要的图案决定捆扎方式
2. 圆点效果：将布料中心抓起用橡皮筋扎紧
3. 条纹效果：用筷子或木棍夹住布料
4. 云纹效果：将布料随意揉捏后扎紧

预处理：将布料浸入清水中，拧至半干状态备用。',
        tips: [
          '纯棉布料染色效果最好，化纤布料不易上色',<br />          '布料要提前洗一遍，去除可能影响染色的物质',
          '湿布更容易操作，也更容易吸收染料',<br />          '设计图案时在脑海中想象展开后的效果'
        ],
        commonMistakes: [
          {
            mistake: '布料上有褶皱染色不均',<br />            solution: '湿布时要抚平所有褶皱再开始捆扎'
          },
          {
            mistake: '布料太干染料不渗透',<br />            solution: '布料要保持半湿状态，但不能滴水'
          },
          {
            mistake: '布料太湿染料太稀',<br />            solution: '拧干到不滴水但保持湿润的程度'
          },
          {
            mistake: '选错布料材质',<br />            solution: '100%纯棉效果最好，可以先剪一小块测试'
          }
        ],
        materials: ['白色纯棉方巾', '清水', '塑料盆'],<br />        image: './assets/images/tiedye-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '捆扎造型的技巧',<br />        description: '捆扎是扎染的灵魂，不同的捆扎方式会产生完全不同的效果。

基本捆扎法：
1. 中心抓扎法：将布料中心抓起，用橡皮筋紧紧缠绕几圈
2. 折叠扎法：将布料对折后再对折，形成多层，用夹子夹住
3. 螺旋扎法：像拧毛巾一样拧布料，然后绑上橡皮筋
4. 折叠+夹板：折成手风琴形状，两边用木板夹住

技巧要点：
- 橡皮筋要扎得足够紧，防止染料渗入
- 同一区域可以多层捆扎，产生深浅变化
- 捆扎后不要再打开，否则图案会乱
- 不同部位使用不同粗细的橡皮筋',
        tips: [
          '橡皮筋要扎紧，但不要扎断布料',<br />          '可以尝试多种捆扎方式组合使用',
          '捆扎后用塑料袋装好，防止水分流失',<br />          '如果想要大理石纹，可以快速旋转布料后再扎'
        ],
        commonMistakes: [
          {
            mistake: '橡皮筋扎得太松',<br />            solution: '染料会渗入扎紧的部分，图案不清晰'
          },
          {
            mistake: '捆扎位置不对',<br />            solution: '先在不重要的位置练习，熟悉后再做正式作品'
          },
          {
            mistake: '多层布料没扎紧',<br />            solution: '用更粗的橡皮筋或多个橡皮筋同时使用'
          },
          {
            mistake: '中途打开检查',<br />            solution: '捆扎前先想好设计，完成后不要中途打开'
          }
        ],
        materials: ['橡皮筋（粗细两种）', '夹子', '塑料袋'],<br />        image: './assets/images/tiedye-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '浸染上色的关键技术',<br />        description: '染色是扎染的核心步骤，需要掌握好时间和技巧。

准备工作：
1. 戴好手套，保护双手
2. 准备两个盆：一个装染料，一个装清水
3. 如果是植物染料，需要先用温水化开
4. 靛蓝染料要先"唤醒"30分钟，看到表面有泡沫即可

染色方法：
1. 将捆扎好的布料完全浸入染料中
2. 轻轻按压，让染料充分渗透
3. 根据想要的颜色深浅决定浸泡时间：
   - 浅色：5-10分钟
   - 中色：15-20分钟
   - 深色：30分钟以上
4. 可以多次浸染，增加层次感
5. 部分浸入可创造渐变效果',
        tips: [
          '戴手套操作，染料弄到手上很难洗掉',<br />          '染色时间越长颜色越深，但有上限',
          '可以先染浅色，干了再染深色部分',<br />          '氧化会让颜色变深，刚取出时会比较浅'
        ],
        commonMistakes: [
          {
            mistake: '染料弄到衣服或手上',<br />            solution: '立即用大量清水冲洗，活性染料需要肥皂'
          },
          {
            mistake: '染色不均匀',<br />            solution: '染色过程中翻动布料，确保各面都接触染料'
          },
          {
            mistake: '颜色太深或太浅',<br />            solution: '可以通过调整浸泡时间和次数来控制'
          },
          {
            mistake: '染料浪费太多',<br />            solution: '用小容器进行少量多次染色'
          }
        ],
        materials: ['染料（靛蓝或活性染料）', '手套', '塑料盆'],<br />        image: './assets/images/tiedye-step3.svg',
        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '清洗固色与晾晒整理',<br />        description: '染色完成后，需要经过清洗和固色才能得到最终作品。

清洗步骤：
1. 从染料中取出布料，放入清水中轻轻漂洗
2. 第一次冲洗会有大量浮色，是正常现象
3. 继续冲洗直到水变清澈
4. 小心解开橡皮筋和夹子（可以保留部分欣赏效果）
5. 展开布料，欣赏独一无二的扎染图案！

固色处理：
1. 如果使用的是活性染料，用盐水固色（盐:水=1:4）
2. 将布料放入盐水浸泡30分钟
3. 再次用清水冲洗干净
4. 晾干时避免阳光直射，防止褪色

注意事项：
- 第一次洗涤要单独洗，防止浮色沾染其他衣物
- 深色扎染前几次洗涤可能会有轻微掉色',
        tips: [
          '冲洗要彻底，否则会持续掉色弄脏其他衣物',<br />          '解开橡皮筋时可能会有惊喜！',
          '晾干时平铺或悬挂都可以，避免折叠压出痕迹',<br />          '熨烫可以去除水渍痕迹，但要隔着布'
        ],
        commonMistakes: [
          {
            mistake: '冲洗时太用力拉扯',<br />            solution: '轻柔按压即可，扎染布料比较脆弱'
          },
          {
            mistake: '图案散开后发现不喜欢',<br />            solution: '这是扎染的特点，下次调整捆扎方式'
          },
          {
            mistake: '晾干后有水渍痕迹',<br />            solution: '平铺晾干，或用低温熨斗隔着布熨烫'
          },
          {
            mistake: '掉色沾染其他衣服',<br />            solution: '前几次单独洗涤，加盐固色'
          }
        ],
        materials: ['清水', '盐（固色用）'],<br />        image: './assets/images/tiedye-step4.svg',
        illustration: 'step4-diagram'
      }
    ]
  },
  {
    id: 'clay-figurine',<br />    name: '泥塑艺术',
    category: '泥塑',
    difficulty: 3,
    duration: '约150分钟',<br />    coverImage: './assets/images/clay-cover.svg',
    description: '泥塑是用黏土塑造各种形象的民间艺术，从可爱的小动物到人物塑像，尽在手中。',<br />    history: '泥塑艺术源远流长，新石器时代就有泥塑人像出土。无锡惠山泥人、天津泥人张、凤翔泥塑都是著名的泥塑流派。泥塑以其质朴可爱的造型深受人们喜爱。',
    materials: ['陶泥或超轻黏土（500g）', '泥塑工具套装', '竹签', '湿布', '调色盘', '丙烯颜料', '画笔', '透明亮光漆'],
    steps: [
      {
        id: 1,
        title: '揉泥醒泥与基础塑形',<br />        description: '泥塑的第一步是准备好泥料，这是决定作品质量的关键。

揉泥方法：
1. 取一块适量的陶泥（约鸡蛋大小用于做小物件）
2. 用掌心反复揉压陶泥，像揉面团一样
3. 将陶泥对折、拍扁、卷起，重复20-30次
4. 揉到泥料表面光滑、不粘手、软硬适中即可
5. 用湿布盖住不用的泥，防止干裂

测试泥料状态：
- 太干：容易开裂，需要加少量水
- 太湿：太粘手，需要多揉一会儿
- 刚好：手感像耳垂，不粘手有弹性

如果是超轻黏土，揉法类似但不需要醒泥。',
        tips: [
          '揉泥像揉面一样，反复折叠按压排气',<br />          '气泡不排干净，烧制时会开裂（陶泥）',
          '随时用湿布盖住不用的泥，防止干裂',<br />          '泥太干可以喷少量水，太湿就多揉一会儿'
        ],
        commonMistakes: [
          {
            mistake: '泥里有气泡导致开裂',<br />            solution: '耐心揉泥，确保排出所有气泡'
          },
          {
            mistake: '泥太干容易碎裂',<br />            solution: '加几滴水，用手揉进泥里'
          },
          {
            mistake: '泥太湿粘手无法操作',<br />            solution: '放在通风处让水分蒸发一些'
          },
          {
            mistake: '泥不够用或太多',<br />            solution: '根据作品大小估算用量，先少量开始'
          }
        ],
        materials: ['陶泥或超轻黏土', '湿布'],<br />        image: './assets/images/clay-figurine-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '塑造基本形状',<br />        description: '塑造是泥塑的核心，需要从大形到细节逐步完成。

基本造型方法：
1. 身体：搓一个椭圆形作为主体
2. 头部：搓一个大圆球
3. 连接：用竹签在连接处各划出粗糙面，沾少量泥浆粘合
4. 四肢：搓四根细长条，弯曲成需要的形状
5. 细节：用手指和工具塑出五官、纹理等

塑造技巧：
- 从大到小：先定大形，再加细节
- 对称检查：经常从正面看是否对称
- 工具配合：手指塑大形，工具做细节
- 随时观察：每隔几步就停下来看看整体效果',
        tips: [
          '先做身体再做头，最后做配件',<br />          '连接处要划毛再粘，更牢固',
          '用手指蘸水可以让表面更光滑',<br />          '随时用湿布擦拭工具，保持干净'
        ],
        commonMistakes: [
          {
            mistake: '头和身体比例失调',<br />            solution: '参考常见比例：头:身约为1:1.5或1:2'
          },
          {
            mistake: '各部分连接不牢固',<br />            solution: '用竹签做骨架，连接处划毛后用泥浆粘合'
          },
          {
            mistake: '形状看起来不自然',<br />            solution: '多观察实物或图片，抓住特征'
          },
          {
            mistake: '细节做得太突出破坏整体',<br />            solution: '细节要服务于整体，不要喧宾夺主'
          }
        ],
        materials: ['陶泥', '竹签'],<br />        image: './assets/images/clay-figurine-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '细节雕刻与纹理表现',<br />        description: '细节决定作品的精致程度，需要细心和耐心。

五官刻画：
1. 眼睛：用小球棒或圆头工具挖出眼眶
2. 眼球：粘上两个小泥球，可以留白也可以上色
3. 嘴巴：用工具刻出嘴缝线，或用手指捏出嘴唇
4. 鼻子：如果是人像，需要捏出鼻梁和鼻尖
5. 耳朵：根据角度添加，注意位置和大小

纹理表现：
- 衣服褶皱：用工具划出平行线条
- 毛发：用梳子或工具划出细纹
- 皮肤质感：用海绵轻轻按压
- 花纹装饰：用工具雕刻或粘贴小泥片',
        tips: [
          '细节要在大形确定后再添加',<br />          '五官位置比形状更重要，多观察对比',
          '工具要保持干净，沾泥会影响刻画',<br />          '做错了可以抹平重新开始，不要着急'
        ],
        commonMistakes: [
          {
            mistake: '眼睛位置不对称',<br />            solution: '先在面部画好中线，对照着定位'
          },
          {
            mistake: '细节太粗糙',<br />            solution: '用更细的工具，减小力度'
          },
          {
            mistake: '添加工具痕迹太明显',<br />            solution: '用湿手指轻轻抹平',
          },
          {
            mistake: '细节做太多显得杂乱',<br />            solution: '抓住主要特征，其他简化处理'
          }
        ],
        materials: ['泥塑工具'],<br />        image: './assets/images/clay-figurine-step3.svg',
        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '晾干上色与保护处理',<br />        description: '泥塑完成后需要妥善处理才能长期保存。

晾干处理：
1. 将作品放在阴凉通风处自然晾干
2. 避免阳光直射，会导致开裂
3. 大型或厚实的作品需要多晾几天
4. 定期翻转，防止变形

测试是否干透：
- 摸起来感觉和湿润时不同
- 重量明显变轻
- 颜色略微变浅

上色方法：
1. 先上底色，填满所有表面
2. 等底色干透后（约2小时）再画细节
3. 用细画笔画五官等精细部分
4. 可以用深色勾勒轮廓线
5. 最后上一层透明亮光漆保护

保存建议：
- 陶泥作品可以烧制，更加结实
- 超轻黏土作品避免碰撞压碎
- 上漆后可以防水防尘',
        tips: [
          '晾干要阴干，不能晒太阳，会开裂',<br />          '厚的地方要多晾几天，可以用牙签测试',
          '上色可以多层，效果更丰富',<br />          '透明漆要等颜料完全干透后再涂'
        ],
        commonMistakes: [
          {
            mistake: '晾干时开裂',<br />            solution: '放在湿度适中的环境，避免风口'
          },
          {
            mistake: '上色后开裂脱落',<br />            solution: '等完全干透再上色，用专用颜料'
          },
          {
            mistake: '颜色不均匀',<br />            solution: '薄涂多层，不要一次性涂太厚'
          },
          {
            mistake: '漆涂太厚不均匀',<br />            solution: '薄涂多遍，或使用哑光剂'
          }
        ],
        materials: ['丙烯颜料', '调色盘', '画笔', '透明亮光漆'],<br />        image: './assets/images/clay-figurine-step4.svg',
        illustration: 'step4-diagram'
      }
    ]
  },
  {
    id: 'shadow-puppet',<br />    name: '皮影戏',
    category: '皮影',
    difficulty: 4,
    duration: '约180分钟',<br />    coverImage: './assets/images/shadow-cover.svg',
    description: '皮影戏是用兽皮或纸板做成人物剪影，通过灯光照射表演故事的古老戏曲形式。',<br />    history: '皮影戏始于西汉，兴于唐朝，盛于清代。汉武帝思念李夫人，方士齐人少翁用棉帛裁成李夫人影像，入夜围方帷，张灯烛，帝坐他帐中遥望见之。这被认为是皮影戏的雏形。',
    materials: ['透明牛皮纸或厚透明塑料片', '尖头剪刀', '马克笔', '竹签（2根，长30cm）', '胶带', '打孔器', '细铁丝或尼龙线', '小铜圈（可选）'],
    steps: [
      {
        id: 1,
        title: '设计皮影人物图样',<br />        description: '皮影戏的灵魂在于设计，一个好的图样是成功的基础。

设计要点：
1. 皮影人物通常采用侧面造型
2. 身体各部分要分开设计，便于后续组装
3. 关节处要留出连接的位置
4. 头部可以单独设计，便于更换
5. 轮廓要清晰，细节不要太多

初学者建议从简单的侧面人物开始：
- 一个头（带帽子或发髻）
- 一个躯干
- 两只手臂（可以带袖子）
- 两条腿（或长袍下摆）

配件设计：
- 武器：刀、剑、旗等
- 装饰：飘带、披风等
- 动物：马、狐狸等',
        tips: [
          '人物造型可以夸张一些，剪影效果更好',<br />          '关节处要留连接的地方，约1cm宽',
          '从简单的侧面人物开始练习',<br />          '先在纸上画草图，满意后再画到材料上'
        ],
        commonMistakes: [
          {
            mistake: '设计太复杂剪不出来',<br />            solution: '初学者从简单的几何形状开始'
          },
          {
            mistake: '关节处太窄容易断',<br />            solution: '连接处至少留1cm宽，用打孔器打孔'
          },
          {
            mistake: '设计对称不好看',<br />            solution: '皮影戏是侧面造型，应该只画一半'
          },
          {
            mistake: '细节太多剪影效果差',<br />            solution: '简化内部细节，突出轮廓特征'
          }
        ],
        materials: ['马克笔', '白纸（草稿）'],<br />        image: './assets/images/shadow-puppet-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '剪刻各部位造型',<br />        description: '剪刻是制作皮影的关键步骤，需要细心和耐心。

剪刻步骤：
1. 将设计好的图样贴在透明材料上
2. 用夹子固定，防止滑动
3. 先用尖头剪刀剪出外轮廓
4. 再剪内部的镂空部分
5. 身体各部分要分开剪

剪刻技巧：
- 从内部开始：先剪小的孔洞，再剪大轮廓
- 转动材料：不要转剪刀，让材料转动
- 尖角处理：先在尖点剪个小三角再转弯
- 边角处理：剪刀要张到刚好大小，避免撕裂

材料选择：
- 牛皮纸：传统材料，效果最好但难剪
- 透明塑料片：好剪但质感差一些
- 建议初学者用塑料片练习',
        tips: [
          '用尖头剪刀剪细节，普通的剪刀剪轮廓',<br />          '边缘要剪光滑，不要有毛刺',
          '小心不要剪断连接的地方',<br />          '可以先用废料练习剪刀的手感'
        ],
        commonMistakes: [
          {
            mistake: '剪断了连接处',<br />            solution: '用胶带粘补，或重新设计图样'
          },
          {
            mistake: '边缘不光滑有毛刺',<br />            solution: '用细砂纸轻轻打磨边缘'
          },
          {
            mistake: '剪刻时材料移动',<br />            solution: '用多个夹子固定，或放在玻璃上操作'
          },
          {
            mistake: '小孔洞剪不圆',<br />            solution: '用打孔器代替剪刀打小孔'
          }
        ],
        materials: ['透明塑料片', '尖头剪刀', '打孔器'],<br />        image: './assets/images/shadow-puppet-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '组装连接各部位',<br />        description: '组装是让皮影能动起来的关键步骤。

连接方法：
1. 在关节处用打孔器打孔
2. 用小铜圈或尼龙线穿过两个孔
3. 两边各留出适当长度，打结固定
4. 确保关节活动自如但不会脱落
5. 测试每个关节的转动角度

关节设计原则：
- 肘关节：活动范围约90度
- 肩关节：活动范围约180度
- 膝关节：活动范围约90度
- 头和身体：可以设计为可拆卸的

组装顺序：
1. 先组装手臂和身体
2. 再组装腿和身体
3. 最后安装头部（可选）
4. 每装好一部分就测试活动度',
        tips: [
          '关节连接要松一些，太紧动不了',<br />          '可以用小铜圈做转轴，更顺滑',
          '测试每个关节的活动范围是否满意',<br />          '尼龙线比铁丝更耐用'
        ],
        commonMistakes: [
          {
            mistake: '关节太紧动不了',<br />            solution: '把孔打大一点，或用更细的线'
          },
          {
            mistake: '关节太松容易脱落',<br />            solution: '打两个结，或用胶水加固'
          },
          {
            mistake: '组装顺序错误导致返工',<br />            solution: '先模拟组装，确定顺序后再正式做'
          },
          {
            mistake: '线露出来不好看',<br />            solution: '线留在背面，用颜色相近的线'
          }
        ],
        materials: ['打孔器', '尼龙线或细铁丝', '胶带', '小铜圈（可选）'],<br />        image: './assets/images/shadow-puppet-step3.svg',
        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '安装操纵杆与调试表演',<br />        description: '安装操纵杆是最后一步，让皮影能够被操控表演。

操纵杆安装：
1. 主杆（长约30cm）穿过身体中心
2. 副杆（长约20cm）连接一只手
3. 用胶带将竹签固定在皮影背面
4. 主杆一般固定在头下方或身体中部
5. 副杆固定在手部

操控技巧：
- 主杆控制整体动作和方向
- 副杆控制手部动作和表情
- 身体微微前倾，影子会更清晰
- 移动时要缓慢均匀，避免突兀

表演准备：
1. 准备一块半透明白布作为幕布
2. 在幕后放置光源（台灯、手电筒等）
3. 调整光源位置，让影子清晰投射
4. 练习基本的走、跑、站等动作
5. 可以配上音乐或旁白增加趣味',
        tips: [
          '操纵杆的位置要方便操作，符合人体工程学',<br />          '至少需要两根操纵杆，一根控制身体，一根控制手',
          '可以对着灯光试试效果，调整影子清晰度',<br />          '多练习，找到最适合的操作手感'
        ],
        commonMistakes: [
          {
            mistake: '影子模糊不清',<br />            solution: '调整光源距离，或使用更亮的灯'
          },
          {
            mistake: '操作不灵活',<br />            solution: '调整操纵杆角度，找到最佳位置'
          },
          {
            mistake: '皮影晃动不稳',<br />            solution: '检查关节是否太松，或增加配重'
          },
          {
            mistake: '动作不自然',<br />            solution: '多观察真人的动作，练习基本功'
          }
        ],
        materials: ['竹签', '胶带', '台灯或手电筒', '白布（幕布）'],<br />        image: './assets/images/shadow-puppet-step4.svg',
        illustration: 'step4-diagram'
      }
    ]
  },
  {
    id: 'embroidery',<br />    name: '刺绣技艺',
    category: '刺绣',
    difficulty: 3,
    duration: '约120分钟',<br />    coverImage: './assets/images/embroidery-cover.svg',
    description: '刺绣是用针线在织物上绣制各种装饰图案的工艺，一针一线，绣出锦绣华章。',<br />    history: '中国刺绣有两千多年历史，四大名绣（苏绣、湘绣、粤绣、蜀绣）闻名于世。苏绣精细雅致，湘绣生动逼真，粤绣富丽堂皇，蜀绣严谨细腻，各有千秋。',
    materials: ['绣布（棉麻面料）', '绣线（各色）', '绣针（细、中、粗各型号）', '绣绷（木制或塑料）', '剪刀', '水溶笔或铅笔', '复写纸', '熨斗'],
    steps: [
      {
        id: 1,
        title: '描图上绷与准备',<br />        description: '刺绣的第一步是准备好绣布和图案。

绣布选择：
1. 纯棉或棉麻面料最适合初学者
2. 布面要平整，不能有结节或瑕疵
3. 白色或浅色布更容易看清图案
4. 布的密度要适中，太稀疏会漏底

上绷步骤：
1. 将绣布洗净、熨烫平整
2. 将绣布覆盖在绣绷上
3. 调整绣绷的螺丝，让布面紧绷
4. 布面要平整无褶皱
5. 四边可以用针线临时固定

图案转移：
1. 用水溶笔或铅笔在布上轻轻画图
2. 或者用复写纸将图案拓印到布上
3. 图案线条要清晰但不要太用力
4. 初学者建议从简单的图案开始',
        tips: [
          '图案可以先在纸上画好再拓印到布上',<br />          '绣绷要绷紧，布不能松，否则绣出来不平整',
          '初学者从简单的小花、小草、字母开始',<br />          '绣布要先洗一遍，去除可能影响颜色的物质'
        ],
        commonMistakes: [
          {
            mistake: '布面松紧不均',<br />            solution: '重新调整绣绷，确保各方向均匀拉紧'
          },
          {
            mistake: '图案画得太重',<br />            solution: '水溶笔痕迹太深可能洗不掉，用力要轻'
          },
          {
            mistake: '布面有褶皱',<br />            solution: '取下重新熨烫后再上绷'
          },
          {
            mistake: '布太大或太小',<br />            solution: '布的四周要留出至少3cm的边缘'
          }
        ],
        materials: ['绣布', '绣绷', '水溶笔或铅笔', '复写纸'],<br />        image: './assets/images/embroidery-step1.svg',
        illustration: 'step1-diagram'
      },
      {
        id: 2,
        title: '穿针引线与基础针法',<br />        description: '刺绣的基础是掌握正确的穿针和基本针法。

穿针方法：
1. 取出一根绣线（约手臂长）
2. 将线头润湿，便于穿入针眼
3. 对折绣线两端一起穿入针眼
4. 将针尾朝上，线在下方
5. 在线尾打一个小结，防止脱线

基本针法：

平针绣（直线绣）：
- 最基础的针法，针脚要均匀
- 运针方向要一致
- 适合绣直线和曲线轮廓

回针绣（轮廓绣）：
- 前进一针，后退半针
- 适合绣制轮廓线
- 线迹更紧密，不易看到底布

缎面绣（填充绣）：
- 平行排列的直线针脚
- 紧密排列填满区域
- 适合填充色块

法国结（打结绣）：
- 在针上绕线2-3圈
- 拉紧形成小圆点
- 常用于花蕊、眼睛等',
        tips: [
          '初学者用2-3股线比较好绣',<br />          '线不要太长，容易打结，约50cm为宜',
          '针有大小之分，细针配细线，粗针配粗线',<br />          '每绣几针就把线整理一下，防止缠绕'
        ],
        commonMistakes: [
          {
            mistake: '线打结成一团',<br />            solution: '线太长时要及时剪断重穿，不要勉强继续'
          },
          {
            mistake: '针脚大小不一',<br />            solution: '用铅笔在布上画好间距参考线'
          },
          {
            mistake: '线从布面背面露出来',<br />            solution: '在起针和收针时多打几个结，或藏入针脚中'
          },
          {
            mistake: '针扎到手指',<br />            solution: '使用顶针，保护手指'
          }
        ],
        materials: ['绣线', '绣针'],<br />        image: './assets/images/embroidery-step2.svg',
        illustration: 'step2-diagram'
      },
      {
        id: 3,
        title: '针法练习与图案绣制',<br />        description: '掌握基础针法后，可以开始绣制简单图案了。

练习建议：
1. 先在废布上练习各种针法
2. 熟悉后再在正式绣布上操作
3. 每种针法至少练习10cm
4. 注意手势和力道的控制

图案绣制步骤：
1. 从图案中心或最显眼的部分开始
2. 先绣大块区域，再绣细节
3. 每绣完一个区域就停下来检查
4. 调整线迹方向和松紧度
5. 用远观的方式检查整体效果

配色技巧：
- 选择2-3个主色调，不要太杂
- 用深浅变化表现层次
- 轮廓线可以用对比色突出
- 参考配色表或自然界的颜色',
        tips: [
          '要有耐心，慢慢绣，一针一线都是功夫',<br />          '错了可以拆掉重绣，刺绣不怕返工',
          '每绣完一段就用手指轻轻抚平',<br />          '从中心开始绣可以保证图案居中'
        ],
        commonMistakes: [
          {
            mistake: '线迹方向不一致',<br />            solution: '绣之前在心里规划好方向，统一手势'
          },
          {
            mistake: '图案绣歪了',<br />            solution: '定期远观检查，发现偏差及时调整'
          },
          {
            mistake: '线太紧勒出痕迹',<br />            solution: '放松手腕，线要拉平但不要拉太紧'
          },
          {
            mistake: '颜色搭配不协调',<br />            solution: '先在小纸上试配色，满意后再用'
          }
        ],
        materials: [],
        image: './assets/images/embroidery-step3.svg',<br />        illustration: 'step3-diagram'
      },
      {
        id: 4,
        title: '收尾整理与成品完成',<br />        description: '完成刺绣后需要进行收尾处理，让作品更加美观。

收尾步骤：
1. 在背面将最后一针藏入绣线中
2. 剪断线头（留约1cm）
3. 轻轻按压线头，防止松开
4. 如果有水溶笔痕迹，用清水洗净
5. 晾干后熨烫平整（隔着布）

整理方法：
1. 用清水轻轻漂洗绣品
2. 不要揉搓，轻轻按压
3. 用毛巾吸干水分
4. 阴凉通风处晾干
5. 从背面低温熨烫

成品建议：
- 可以做成立书签、杯垫、挂饰
- 用框架装裱更精美
- 避免阳光直射，防止褪色
- 脏了可以用湿布轻轻擦拭',
        tips: [
          '要有耐心，慢慢绣，享受过程',<br />          '错了可以拆掉重绣，没有一针是白费的',
          '成品可以做成书签、小挂画、杯垫等',<br />          '第一次可以绣小尺寸作品，容易完成'
        ],
        commonMistakes: [
          {
            mistake: '收针时线头松开',<br />            solution: '多打几个小结，或将线头藏入针脚中'
          },
          {
            mistake: '水洗后变形',<br />            solution: '从水中取出后立即整理形状再晾干'
          },
          {
            mistake: '熨烫时烫坏了线',<br />            solution: '一定要隔着布熨烫，温度不要太高'
          },
          {
            mistake: '成品卷边不平整',<br />            solution: '用淀粉水浆一下，或送出去专业装裱'
          }
        ],
        materials: ['剪刀'],<br />        image: './assets/images/embroidery-step4.svg',
        illustration: 'step4-diagram'
      }
    ]
  }
];

// AI点评模板
const aiReviewTemplates = {
  excellent: {
    rating: '优秀',
    score: 95,
    stars: 5,
    dimensions: {
      completion: {
        label: '完成度',
        stars: 5,
        score: 96,
        description: '作品完整度很高，所有关键部分都已完成，结构清晰完整。',
        strengths: [
          '整体结构完整，没有遗漏重要部分',<br />          '造型轮廓清晰，形态准确',
          '各部分比例协调，整体感强'
        ]
      },
      detail: {
        label: '细节准确性',
        stars: 5,
        score: 94,
        description: '细节处理非常到位，展现了扎实的基本功和细致的观察力。',
        strengths: [
          '线条流畅自然，转折处过渡圆滑',<br />          '细小部分处理精准，没有毛边',
          '对称部位高度一致，比例准确'
        ]
      },
      aesthetics: {
        label: '美观度',
        stars: 5,
        score: 95,
        description: '作品具有很高的艺术表现力，整体效果赏心悦目。',
        strengths: [
          '整体视觉效果协调美观',<br />          '富有艺术感和创意表现力',
          '细节装饰恰到好处，不冗余'
        ]
      }
    },
    overallStrengths: [
      '作品展现了扎实的基本功和出色的动手能力',<br />      '细节处理超出预期，看得出很有天赋',
      '整体完成度高，创意表现突出'
    ],
    suggestions: [
      '可以尝试更复杂的纹样和造型组合',<br />      '在保持精细度的同时可以加入更多个人风格',
      '可以挑战更高难度的作品进一步提升'
    ],
    nextStepAdvice: '你的基础非常扎实，已经具备了进阶学习的条件。建议挑战更复杂的作品，尝试更高级的技法和更精细的细节处理。相信你会在非遗手作的道路上越走越远！'
  },
  good: {
    rating: '良好',
    score: 82,
    stars: 4,
    dimensions: {
      completion: {
        label: '完成度',
        stars: 4,
        score: 85,
        description: '作品基本完整，主要结构都已呈现，整体效果不错。',
        strengths: [
          '主体结构完整，造型基本准确',<br />          '关键部分都已表现出来',
          '整体轮廓清晰可辨'
        ]
      },
      detail: {
        label: '细节准确性',
        stars: 4,
        score: 80,
        description: '细节处理比较到位，有几处做得特别好，部分地方还有提升空间。',
        strengths: [
          '大部分细节处理得当',<br />          '线条基本流畅，方向把控不错',
          '有几处细节处理得很有感觉'
        ]
      },
      aesthetics: {
        label: '美观度',
        stars: 4,
        score: 81,
        description: '作品整体美观度良好，视觉效果令人满意。',
        strengths: [
          '整体造型美观，视觉效果不错',<br />          '色彩搭配协调舒服',
          '有一定的艺术表现力'
        ]
      }
    },
    overallStrengths: [
      '整体完成度不错，基本功比较扎实',<br />      '看得出来你很认真、很有耐心',
      '有几处细节处理得很不错'
    ],
    suggestions: [
      '注意对称性，两边可以更均匀一些',<br />      '边缘处理可以再细致一点，减少毛边',
      '力度可以再均匀一些，保持一致性'
    ],
    nextStepAdvice: '做得很好！继续保持这份耐心和热情。多练习几次，注意细节的打磨，你会进步更快的。坚持就是胜利，加油！'
  },
  fair: {
    rating: '及格',
    score: 68,
    stars: 3,
    dimensions: {
      completion: {
        label: '完成度',
        stars: 3,
        score: 70,
        description: '作品基本完成，主体结构呈现，但部分地方还有欠缺。',
        strengths: [
          '大体形状是对的，能看出是什么',<br />          '主要结构都做出来了',
          '完成了大部分步骤'
        ]
      },
      detail: {
        label: '细节准确性',
        stars: 3,
        score: 65,
        description: '细节方面还有提升空间，部分地方处理得比较粗糙。',
        strengths: [
          '大方向是对的，细节可以再打磨',<br />          '有几个地方做得还不错',
          '能看出认真尝试的态度'
        ]
      },
      aesthetics: {
        label: '美观度',
        stars: 3,
        score: 68,
        description: '作品整体效果还可以，经过练习会更好看。',
        strengths: [
          '基本造型是对的，有提升空间',<br />          '整体感觉还不错',
          '有潜力，多练习会更好'
        ]
      }
    },
    overallStrengths: [
      '成功完成了全部步骤，很棒！',<br />      '敢于动手尝试就是好的开始',
      '态度认真，值得肯定'
    ],
    suggestions: [
      '建议再仔细看一遍步骤要点',<br />      '操作时慢一点，注意方向和对齐',
      '多练习基础动作，熟能生巧',<br />      '不要着急，慢工出细活'
    ],
    nextStepAdvice: '第一次做能完成成这样已经很棒了！每个人都是从新手开始的。建议重新看一遍教程，特别注意细节处理的要点。多练习几次，下次一定会做得更好的！'
  }
};

function generateReview(stepIndex, projectId) {
  const rand = Math.random();
  let baseTemplate;
  
  if (rand > 0.3) {
    baseTemplate = { ...aiReviewTemplates.good };
  } else if (rand > 0.1) {
    baseTemplate = { ...aiReviewTemplates.excellent };
  } else {
    baseTemplate = { ...aiReviewTemplates.fair };
  }

  const variance = Math.floor(Math.random() * 8) - 4;
  baseTemplate.score = Math.max(60, Math.min(99, baseTemplate.score + variance));
  
  for (const key in baseTemplate.dimensions) {
    const dimVariance = Math.floor(Math.random() * 6) - 3;
    baseTemplate.dimensions[key].score = Math.max(60, Math.min(99, baseTemplate.dimensions[key].score + dimVariance));
  }

  baseTemplate.overallStrengths = pickRandom(baseTemplate.overallStrengths, 3);
  baseTemplate.suggestions = pickRandom(baseTemplate.suggestions, Math.min(3, baseTemplate.suggestions.length));

  for (const key in baseTemplate.dimensions) {
    baseTemplate.dimensions[key].strengths = pickRandom(
      baseTemplate.dimensions[key].strengths, 
      Math.min(2, baseTemplate.dimensions[key].strengths.length)
    );
  }

  return baseTemplate;
}

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// 本地存储管理
const Storage = {
  getProgress() {
    try {
      return JSON.parse(localStorage.getItem('heritage_progress') || '{}');
    } catch {
      return {};
    }
  },
  setProgress(projectId, step, completedSteps) {
    const progress = this.getProgress();
    progress[projectId] = {
      currentStep: step,
      completedSteps: completedSteps || [],
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('heritage_progress', JSON.stringify(progress));
  },
  getUserName() {
    return localStorage.getItem('heritage_user_name') || '非遗学徒';
  },
  setUserName(name) {
    localStorage.setItem('heritage_user_name', name);
  },
  getCertificates() {
    try {
      return JSON.parse(localStorage.getItem('heritage_certificates') || '[]');
    } catch {
      return [];
    }
  },
  addCertificate(projectId, projectName) {
    const certs = this.getCertificates();
    if (certs.find(c => c.projectId === projectId)) return;
    certs.push({
      id: Date.now(),
      projectId,
      projectName,
      completedAt: new Date().toISOString(),
      userName: this.getUserName()
    });
    localStorage.setItem('heritage_certificates', JSON.stringify(certs));
  },
  getCompletedCount() {
    const certs = this.getCertificates();
    return certs.length;
  }
};

