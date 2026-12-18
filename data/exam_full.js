/* =========================================================
   KET 全真模拟题库扩展包 v2 — A2 Key for Schools 14 Part 全覆盖
   追加到 window.EXAM：新题型 + 现有题型扩充组
   read3 = Reading Part 3 长文细节理解（5 题/组）
   read4 = Reading Part 4 多选完形（6 空/组）
   read5 = Reading Part 5 一词填空（6 空/组）
   list4 = Listening Part 4 短独白抓主旨（5 题/组）
   list5 = Listening Part 5 人物信息匹配（5 题/组）
   speak2 = Speaking Part 2 话题卡讨论（图片提示 + 喜好理由）
   ========================================================= */
(function(){
var E=window.EXAM=window.EXAM||{};
function add(k,arr){E[k]=(E[k]||[]).concat(arr);}

/* ---------------- Reading Part 3：长文细节理解 · 5 题/组 ---------------- */
add('read3',[
{id:'r3a',title:'A school garden',text:'Last year our school had an empty piece of land behind the library. Some students wanted to turn it into a garden, but others thought it would be too much work. Our science teacher, Mrs Reed, helped us write a plan. We asked every class what they would like to grow. Most students chose tomatoes, strawberries and sunflowers. In March we built six wooden boxes and filled them with soil. We watered the plants every afternoon after school. By July we had more tomatoes than we could eat, so we sold some at the school fair and gave the money to an animal home. Next year we want to add a small pond for frogs.',
qs:[
{q:'What was behind the library before the garden?',o:['A pond','Empty land','A wooden box'],a:1},
{q:'Who helped the students write their plan?',o:['Their parents','The head teacher','Their science teacher'],a:2},
{q:'What did most students want to grow?',o:['Tomatoes and strawberries','Rice and potatoes','Only sunflowers'],a:0},
{q:'When did the students water the plants?',o:['Before lessons','In the morning','After school'],a:2},
{q:'What did the students do with the extra tomatoes?',o:['They gave them to neighbours','They sold them at a fair','They threw them away'],a:1}
]},
{id:'r3b',title:'My new friend Leo',text:'Leo moved to our town in April and started in my class. At first he was very quiet and did not speak to anyone. Our teacher asked me to show him around the school, so I took him to the library, the sports hall and the canteen at lunchtime. He told me that his family came from Italy and that he liked football more than anything. I invited him to play with us after school, and he scored two goals in his first game. Now he is the funniest person in our class and he teaches me Italian words every Friday. His mum sometimes brings us pizza to share. I am glad I was the first person to talk to him.',
qs:[
{q:'When did Leo join the class?',o:['In January','In April','In July'],a:1},
{q:'Why did the writer show Leo around the school?',o:['The teacher asked them to','Leo was lost','It was a school rule'],a:0},
{q:'What does Leo enjoy most?',o:['Reading','Cooking','Football'],a:2},
{q:'What does Leo teach the writer on Fridays?',o:['Italian words','Maths','Football skills'],a:0},
{q:'Which word best describes Leo now?',o:['Shy','Friendly','Angry'],a:1}
]},
{id:'r3c',title:'A trip to the science museum',text:'Our class visited the science museum last Thursday. We travelled there by bus and arrived at ten o’clock. Our guide, Sam, first showed us a room full of old machines and explained how people used them a hundred years ago. Then we went to the space room, where I learned that the moon is moving away from the earth very slowly. My favourite part was the water area: we built a small dam and tested how fast the water moved. We ate our packed lunches in the museum garden because the cafe was full. Before we left, our teacher bought everyone a small robot kit with the school money. I think it was the best school trip this year.',
qs:[
{q:'How did the class travel to the museum?',o:['By train','By bus','By bike'],a:1},
{q:'What did Sam show them first?',o:['Old machines','The space room','A robot kit'],a:0},
{q:'What did the writer learn about the moon?',o:['It is very hot','It is moving away from earth','It has no light'],a:1},
{q:'Why did they eat in the garden?',o:['It was sunny','They liked it there','The cafe was full'],a:2},
{q:'What did the teacher buy for everyone?',o:['A book','A robot kit','A ticket'],a:1}
]},
{id:'r3d',title:'The lost wallet',text:'On Saturday morning I was riding my bike to the market when I saw a wallet on the pavement. It was brown and there was a photo of a young woman and a little boy inside. There was also a phone number written on a piece of paper. I called the number and a woman answered. She sounded worried. She said she had lost her wallet on the bus and thought it was gone forever. We agreed to meet at the bus stop near my house half an hour later. When she arrived, she was with the boy from the photo. She tried to give me some money, but I said it was not necessary. She hugged me and the boy gave me a drawing he had made at school. That small drawing is now on my bedroom wall.',
qs:[
{q:'Where did the writer find the wallet?',o:['On a bus','On the pavement','In a shop'],a:1},
{q:'What was inside the wallet?',o:['A photo and a phone number','A lot of money','A bus ticket'],a:0},
{q:'How did the woman feel on the phone?',o:['Angry','Worried','Bored'],a:1},
{q:'Where did they meet?',o:['At the market','At the bus stop','At the writer’s school'],a:1},
{q:'What did the boy give the writer?',o:['A drawing','Some money','A photo'],a:0}
]},
{id:'r3e',title:'Learning to cook',text:'Last month my dad decided that I should learn to cook simple meals. I was not happy about it at first because I thought cooking was only for adults. He started with easy things: boiling eggs, making sandwiches and cutting fruit. I burned the first two eggs and cut an apple too quickly, but Dad said mistakes were part of learning. Last Sunday I made dinner for the whole family. I cooked pasta with tomato sauce and made a salad. My sister said the pasta was better than ours from the restaurant, which made me very proud. Now I cook breakfast every Saturday and my mum says I am allowed to use the big knife if I am careful.',
qs:[
{q:'Why was the writer unhappy at first?',o:['Cooking seemed too difficult','They thought cooking was for adults','They were afraid of fire'],a:1},
{q:'Which was NOT one of the first tasks?',o:['Boiling eggs','Making sandwiches','Baking a cake'],a:2},
{q:'What did Dad say about mistakes?',o:['They must be avoided','They are part of learning','They cost too much'],a:1},
{q:'What did the writer cook for the family?',o:['Pasta and salad','Eggs and fruit','Pizza'],a:0},
{q:'What can the writer do now on Saturdays?',o:['Cook breakfast','Go to a restaurant','Sleep longer'],a:0}
]},
{id:'r3f',title:'The school newspaper',text:'Our school newspaper started three years ago with only four pages and fifty copies. A group of students wrote all the articles by hand and our art teacher helped with the drawings. Today it has twelve pages and five hundred copies, and students from other classes send us their stories every week. There are sections for sports, books, school news and a funny page with jokes. Last term we interviewed a famous writer who came to our school, and that article was the most popular one ever. The newspaper team meets every Tuesday after school. You do not need to be a good writer to join — you can take photos, draw pictures or sell copies to students. We are always happy to welcome new people.',
qs:[
{q:'How many copies were there at first?',o:['Four','Fifty','Five hundred'],a:1},
{q:'Who helped with the drawings at first?',o:['A student','The art teacher','A famous writer'],a:1},
{q:'Which section is NOT mentioned?',o:['Sports','Books','Cooking'],a:2},
{q:'What was the most popular article about?',o:['A school trip','A famous writer','A football game'],a:1},
{q:'When does the newspaper team meet?',o:['Every Monday','Every Tuesday','Every Friday'],a:1}
]}
]);

/* ---------------- Reading Part 4：多选完形 · 6 空/组 ---------------- */
add('read4',[
{id:'r4a',title:'A morning market',text:'Every Sunday our family visits the market near our house. It starts early, at about six o\u2019clock, and by nine most of the stalls are (1)___ . My mother loves the fruit stall because the apples are always (2)___ and cheap. My father usually buys a newspaper and a cup of coffee from a small (3)___ next to the flower seller. I like to look at the second-hand books — last week I (4)___ a book about space for only two pounds. The market is a busy place, but everyone seems (5)___ . We always go home with a big bag and a (6)___ feeling.',
qs:[
{q:1,before:'most of the stalls are',after:'.',o:['closed','open','full'],a:0},
{q:2,before:'the apples are always',after:'and cheap',o:['fresh','heavy','angry'],a:0},
{q:3,before:'a small',after:'next to the flower seller',o:['cafe','school','station'],a:0},
{q:4,before:'last week I',after:'a book about space',o:['bought','sold','wrote'],a:0},
{q:5,before:'everyone seems',after:'.',o:['happy','tired','quiet'],a:0},
{q:6,before:'with a big bag and a',after:'feeling',o:['good','sad','cold'],a:0}
]},
{id:'r4b',title:'My pen friend',text:'I have a pen friend called Emilia. She lives in a small village in Spain and we (1)___ emails to each other every month. She is fourteen and she has got a brother who is (2)___ than her. Emilia goes to school by bus because her village is quite (3)___ from the town. Her favourite subject is maths, but she also enjoys (4)___ photos of birds. Last summer she came to England and we (5)___ together for two weeks. She said the weather here was too (6)___ , but she loved the sea.',
qs:[
{q:1,before:'we',after:'emails to each other',o:['send','do','make'],a:0},
{q:2,before:'a brother who is',after:'than her',o:['young','younger','youngest'],a:1},
{q:3,before:'her village is quite',after:'from the town',o:['near','long','far'],a:2},
{q:4,before:'she also enjoys',after:'photos of birds',o:['take','taking','took'],a:1},
{q:5,before:'we',after:'together for two weeks',o:['stay','stayed','staying'],a:1},
{q:6,before:'the weather here was too',after:', but she loved the sea',o:['rain','raining','rainy'],a:2}
]},
{id:'r4c',title:'The school library',text:'Our school library is on the second floor. It is not very big, (1)___ it has more than three thousand books. There are desks near the window where you can (2)___ quietly, and two computers for looking things up on the internet. The librarian, Miss Green, is always (3)___ to help. If you cannot find a book, she will (4)___ you where to look. You can borrow up to four books for two weeks, but you must (5)___ them back on time. Last month I borrowed a book about animals and found it so (6)___ that I read it twice.',
qs:[
{q:1,before:'It is not very big,',after:'it has more than',o:['but','so','because'],a:0},
{q:2,before:'where you can',after:'quietly',o:['work','walk','wash'],a:0},
{q:3,before:'is always',after:'to help',o:['ready','busy','late'],a:0},
{q:4,before:'she will',after:'you where to look',o:['show','say','tell'],a:0},
{q:5,before:'you must',after:'them back on time',o:['take','bring','give'],a:2},
{q:6,before:'found it so',after:'that I read it twice',o:['interesting','interested','interest'],a:0}
]},
{id:'r4d',title:'A rainy Saturday',text:'It rained all day last Saturday, so we could not (1)___ football in the park. My brother wanted to play computer games, but I decided to (2)___ a cake with Mum. We found a recipe in a book and (3)___ all the things we needed. Mixing the eggs and flour was easy, but the cake was not (4)___ until forty minutes later. When Dad came home, the whole house (5)___ wonderful. We ate the cake in the living room and watched a film. Mum said we could make one every (6)___ Saturday if we wanted to.',
qs:[
{q:1,before:'we could not',after:'football in the park',o:['play','playing','played'],a:0},
{q:2,before:'I decided to',after:'a cake with Mum',o:['make','do','have'],a:0},
{q:3,before:'and',after:'all the things we needed',o:['buy','bought','buying'],a:1},
{q:4,before:'the cake was not',after:'until forty minutes later',o:['ready','real','really'],a:0},
{q:5,before:'the whole house',after:'wonderful',o:['smelled','sounded','looked'],a:0},
{q:6,before:'every',after:'Saturday',o:['other','another','second'],a:0}
]},
{id:'r4e',title:'A letter to Grandma',text:'Dear Grandma,\nThank you for the boots you sent me for my birthday. They are exactly the (1)___ I wanted and they keep my feet warm on the way to school. Yesterday we had our first (2)___ test at school. I was a little nervous before it, but most of the questions were (3)___ . Our teacher says we should read more English books, so I have (4)___ one from the library about a girl who travels around the world. Next weekend Mum and I are going to (5)___ you. We will take the train and arrive before lunch. I can\u2019t (6)___ to see you!\nLove, Anna',
qs:[
{q:1,before:'exactly the',after:'I wanted',o:['one','ones','thing'],a:1},
{q:2,before:'our first',after:'test at school',o:['maths','science','English'],a:2},
{q:3,before:'most questions were',after:'.',o:['easy','easily','ease'],a:0},
{q:4,before:'I have',after:'one from the library',o:['borrow','borrowed','borrowing'],a:1},
{q:5,before:'going to',after:'you',o:['visit','watch','look'],a:0},
{q:6,before:'I can\u2019t',after:'to see you',o:['wait','waited','waiting'],a:0}
]},
{id:'r4f',title:'A school football team',text:'Our football team practice starts at four o\u2019clock, straight after (1)___ . We must bring our own boots and a bottle of water. Coach Miller is strict about (2)___ on time, so nobody is ever late. Last month we played against a team from another school and I scored my first (3)___ . I felt very (4)___ when everyone shouted my name. Our team is not the best in the town, but we (5)___ hard every week and we never give up. Next term we hope to (6)___ the local competition.',
qs:[
{q:1,before:'straight after',after:'.',o:['school','lunch','breakfast'],a:0},
{q:2,before:'strict about',after:'on time',o:['arrive','arriving','arrived'],a:1},
{q:3,before:'I scored my first',after:'.',o:['goal','game','point'],a:0},
{q:4,before:'I felt very',after:'when everyone shouted',o:['proud','proudly','pride'],a:0},
{q:5,before:'but we',after:'hard every week',o:['train','training','trained'],a:0},
{q:6,before:'hope to',after:'the local competition',o:['win','beat','take'],a:0}
]}
]);

/* ---------------- Reading Part 5：一词填空 · 6 空/组 ---------------- */
add('read5',[
{id:'r5a',title:'An email about a party',text:'Hi Tom,\nI am having a party (1)___ Saturday to celebrate my birthday. It will start (2)___ three o\u2019clock at my house. We are going to play games and my mum will make a big cake. Can you bring some music? I have got speakers, (3)___ I need more songs. My house is next (4)___ the park, so it is easy to find. Please tell me (5)___ you can come before Friday. I really hope you can make (6)___ .\nBest wishes, \nSara',
qs:[
{q:1,before:'having a party',after:'Saturday',a:'on'},
{q:2,before:'start',after:'three o\u2019clock',a:'at'},
{q:3,before:'speakers,',after:'I need more songs',a:'but'},
{q:4,before:'next',after:'the park',a:'to'},
{q:5,before:'tell me',after:'you can come',a:'if'},
{q:6,before:'make',after:'.',a:'it'}
]},
{id:'r5b',title:'A weekend plan',text:'Dear Amy,\nThe weather is nice this weekend, (1)___ why don\u2019t we go to the beach? We can take the bus (2)___ the morning and come back in the evening. I will bring some sandwiches and you can bring (3)___ drinks. Don\u2019t forget your hat (4)___ it will be sunny. If it rains, we can (5)___ to the cinema instead. Let me know what you think (6)___ dinner time.\nLove, \nKate',
qs:[
{q:1,before:'this weekend,',after:'why don\u2019t we',a:'so'},
{q:2,before:'take the bus',after:'the morning',a:'in'},
{q:3,before:'you can bring',after:'drinks',a:'some'},
{q:4,before:'your hat',after:'it will be sunny',a:'because'},
{q:5,before:'we can',after:'to the cinema',a:'go'},
{q:6,before:'what you think',after:'dinner time',a:'at'}
]},
{id:'r5c',title:'My favourite book',text:'My favourite book is called The Little Garden. It was (1)___ by a writer from Canada and it has two hundred pages. The story is (2)___ a boy who finds an old key in his grandfather\u2019s house. When he opens the small door, he discovers a garden (3)___ of colourful flowers. I read the book (4)___ two days because I could not put it down. The (5)___ part is when the boy shares the garden with his neighbours. I think it is a book (6)___ everyone should read.',
qs:[
{q:1,before:'It was',after:'by a writer',a:'written'},
{q:2,before:'The story is',after:'a boy',a:'about'},
{q:3,before:'a garden',after:'of colourful flowers',a:'full'},
{q:4,before:'I read the book',after:'two days',a:'in'},
{q:5,before:'The',after:'part is when',a:'best'},
{q:6,before:'a book',after:'everyone should read',a:'that'}
]},
{id:'r5d',title:'A note for the teacher',text:'Dear Miss Brown,\nI am sorry I was (1)___ from school yesterday. I had a cold and my mother took me to the (2)___ . The doctor said I should stay at home for one day. I have already (3)___ the maths homework and I will bring it tomorrow. Could you please (4)___ me the English page I missed? My notebook is (5)___ my bag at the moment. Thank you (6)___ your help.\nYours, \nJack',
qs:[
{q:1,before:'I was',after:'from school',a:'absent'},
{q:2,before:'took me to the',after:'.',a:'doctor'},
{q:3,before:'I have already',after:'the maths homework',a:'finished'},
{q:4,before:'please',after:'me the English page',a:'give'},
{q:5,before:'My notebook is',after:'my bag',a:'in'},
{q:6,before:'Thank you',after:'your help',a:'for'}
]},
{id:'r5e',title:'A sports club',text:'Our sports club meets (1)___ Wednesday afternoon. You can choose football, tennis (2)___ swimming. The club is open (3)___ students between ten and fourteen years old. It costs three pounds (4)___ month, but the first week is free. Last year we (5)___ a trip to a swimming pool in the city centre. Everyone had a great time and we made lots of new (6)___ . Come and join us!',
qs:[
{q:1,before:'meets',after:'Wednesday afternoon',a:'on'},
{q:2,before:'football, tennis',after:'swimming',a:'or'},
{q:3,before:'open',after:'students',a:'for'},
{q:4,before:'three pounds',after:'month',a:'a'},
{q:5,before:'we',after:'a trip to a swimming pool',a:'had'},
{q:6,before:'lots of new',after:'.',a:'friends'}
]},
{id:'r5f',title:'An email to a friend',text:'Hi Lucy,\nI got your email yesterday and I was happy to (1)___ from you. I am fine here in London. The city is big, (2)___ I already know my way around. I live near a park where I often go (3)___ a walk after school. My new school starts at eight thirty, which is (4)___ than my old school. The teachers are friendly and I have made two good (5)___ . Write back soon and tell me (6)___ your school day is like.\nBye, \nMia',
qs:[
{q:1,before:'happy to',after:'from you',a:'hear'},
{q:2,before:'The city is big,',after:'I already know',a:'but'},
{q:3,before:'go',after:'a walk',a:'for'},
{q:4,before:'which is',after:'than my old school',a:'later'},
{q:5,before:'made two good',after:'.',a:'friends'},
{q:6,before:'tell me',after:'your school day is like',a:'what'}
]}
]);

/* ---------------- Listening Part 4：短独白抓主旨 · 5 题/组 ---------------- */
add('list4',[
{id:'l4a',title:'Five short messages',qs:[
{mono:'I love this shop because the books are cheap and the staff always help me find what I want. I go there every Saturday with my dad.',q:'Why does the speaker like the shop?',o:['The books are cheap and the staff are helpful','It is open all night','It sells only school books'],a:0},
{mono:'Sorry I am late. The bus was full and the next one did not come for twenty minutes. I will be there as soon as I can.',q:'Why is the speaker late?',o:['They missed the bus stop','The bus was full and the next one was late','They forgot the time'],a:1},
{mono:'My sister has a new job at the animal home. She walks the dogs every morning before she goes to work. She says it is the best part of her day.',q:'What does the speaker’s sister do every morning?',o:['Walks dogs','Works in a shop','Studies at school'],a:0},
{mono:'I tried the new swimming pool yesterday. The water was clean and there were not many people, so I swam for an hour. I will definitely go again.',q:'What did the speaker think of the pool?',o:['Too crowded','Very good','Too cold'],a:1},
{mono:'Remember to bring your passport and your ticket tomorrow. The train leaves at seven, so we must be at the station by six thirty.',q:'What is the speaker doing?',o:['Giving travel instructions','Buying a ticket','Describing a train'],a:0}
]},
{id:'l4b',title:'At school',qs:[
{mono:'The school concert is on Friday evening. Tickets cost four pounds for students and six for adults. You can buy them at the office after lunch.',q:'How much is a student ticket?',o:['Four pounds','Six pounds','Ten pounds'],a:0},
{mono:'I forgot my homework at home. My teacher was not angry, but she said I must bring it tomorrow. I will put it in my bag tonight.',q:'What must the speaker do tomorrow?',o:['Buy a new book','Bring the homework','Apologise to the teacher'],a:1},
{mono:'Our new science teacher is great. She lets us do experiments in every lesson and she never shouts. I think I will enjoy this year.',q:'What does the speaker think of the new teacher?',o:['Strict','Boring','Excellent'],a:2},
{mono:'Lunch today is chicken and rice, but there is also a salad for anyone who does not eat meat. The canteen closes at one thirty.',q:'What is the main message?',o:['What is for lunch','Where to buy food','When school ends'],a:0},
{mono:'I left my keys in the classroom. My friend has got a spare pair, so I can get into my house later. Thanks, Sam!',q:'Who has the keys now?',o:['The teacher','Sam','The speaker'],a:1}
]},
{id:'l4c',title:'Around town',qs:[
{mono:'To get to the museum, go straight on and turn right at the bank. It is next to the post office, on your left. You cannot miss it.',q:'Where is the museum?',o:['Next to the post office','Opposite the bank','Behind the station'],a:0},
{mono:'The cinema ticket is seven pounds, but on Wednesdays it is only four. I suggest we go on Wednesday after school.',q:'What does the speaker suggest?',o:['Going on Wednesday','Buying two tickets','Watching TV'],a:0},
{mono:'I bought these trainers yesterday. They are too small, so I am going back to the shop to change them for a bigger pair.',q:'Why is the speaker going to the shop?',o:['To buy socks','To change the trainers','To return a book'],a:1},
{mono:'The park near my house is closed this week because they are cutting down an old tree. It will open again on Monday.',q:'Why is the park closed?',o:['It is raining','There is a show','They are cutting a tree'],a:2},
{mono:'My mum works in a bakery. She starts at five in the morning, so she goes to bed early. She makes the best bread in town.',q:'What does the speaker say about the mum?',o:['She starts work early','She dislikes bread','She works in a school'],a:0}
]},
{id:'l4d',title:'Daily life',qs:[
{mono:'I usually walk to school, but when it rains my dad drives me. Yesterday it was sunny, so I walked and met my friend on the way.',q:'How did the speaker get to school yesterday?',o:['By car','By bus','On foot'],a:2},
{mono:'My favourite meal is the one my grandmother makes on Sundays. She cooks fish with potatoes and then we all sit together for an hour.',q:'What is the speaker talking about?',o:['A family meal','A restaurant','A cooking class'],a:0},
{mono:'I need a new phone because my old one is broken. I am saving money from my job at the weekend and I hope to buy one next month.',q:'Why does the speaker need a phone?',o:['It was lost','It is broken','It is too small'],a:1},
{mono:'We are going to the zoo tomorrow. The gates open at nine and the bus leaves at eight, so please be ready on time.',q:'When do the zoo gates open?',o:['At eight','At nine','At ten'],a:1},
{mono:'The film was longer than I expected, but it was really funny. I laughed so much that my friends looked at me!',q:'What did the speaker think of the film?',o:['Too long and boring','Short but sad','Funny and enjoyable'],a:2}
]},
{id:'l4e',title:'Hobbies and plans',qs:[
{mono:'I started learning the guitar last month. I practise for twenty minutes every evening, and my teacher says I am getting better quickly.',q:'How long does the speaker practise each evening?',o:['Ten minutes','Twenty minutes','An hour'],a:1},
{mono:'Our family is going to the seaside in August. We will stay in a small hotel near the beach for one week. I am really excited.',q:'Where will they stay?',o:['In a tent','With relatives','In a hotel'],a:2},
{mono:'I joined a running club because I wanted to make friends. We run twice a week and then we have a drink together. It is great fun.',q:'Why did the speaker join the club?',o:['To win races','To make friends','To lose weight'],a:1},
{mono:'My brother collects stamps. He has got more than five hundred from thirty different countries and he keeps them in a special book.',q:'How many stamps has he got?',o:['More than five hundred','Exactly thirty','Less than one hundred'],a:0},
{mono:'I would like to be a doctor when I leave school. I am good at science and I enjoy helping people, so it seems like the right job for me.',q:'What does the speaker want to be?',o:['A teacher','A doctor','A scientist'],a:1}
]},
{id:'l4f',title:'Messages at home',qs:[
{mono:'Mum, I am at the library with Lisa. I will be home for dinner at six. Please do not wait for me before then.',q:'Where is the speaker now?',o:['At school','At the library','At a friend’s house'],a:1},
{mono:'This is a message for Jack. Your bike is ready. The shop will close at six, so please collect it before then. The repair cost twenty pounds.',q:'What is ready?',o:['The bike','The homework','The ticket'],a:0},
{mono:'We need some milk and bread from the shop. Can you get it on your way home? I will pay you back tomorrow.',q:'What does the speaker ask for?',o:['Money','Food from the shop','A lift home'],a:1},
{mono:'The weather forecast says it will rain all weekend, so we will not have a picnic. Let us watch a film at home instead.',q:'What will they do this weekend?',o:['Have a picnic','Watch a film','Go swimming'],a:1},
{mono:'Thank you for helping me with my homework yesterday. I understand the maths now. You are a very good friend.',q:'Why is the speaker saying thank you?',o:['For a gift','For help with homework','For a lift'],a:1}
]}
]);

/* ---------------- Listening Part 5：人物信息匹配 · 5 题/组 ---------------- */
add('list5',[
{id:'l5a',title:'Who helps with what?',mono:'We are organising the school show and five students are helping. Emma is making the costumes because she loves sewing. Anton wanted to do the lights, but the teacher said no, so he is finding CDs with music. Julia is doing the make-up. Karl is very good at art, so he is drawing the posters. Sarah chose the clothes that everyone will wear. George is bringing some snacks for the party afterwards.',
qs:[
{q:'Emma',o:['Drawing posters','Making costumes','Doing make-up'],a:1},
{q:'Anton',o:['Finding CDs','Doing the lights','Bringing snacks'],a:0},
{q:'Julia',o:['Doing make-up','Choosing clothes','Making costumes'],a:0},
{q:'Karl',o:['Drawing posters','Finding CDs','Choosing clothes'],a:0},
{q:'Sarah',o:['Bringing snacks','Choosing clothes','Doing make-up'],a:1}
]},
{id:'l5b',title:'What did each person lose?',mono:'Five students lost something at the school fair. Tom lost his blue water bottle near the book stall. Anna cannot find her black notebook with a cat on the cover. Ben lost a red umbrella on the way to the car park. Lucy is looking for her white scarf, which she took off in the canteen. Jack lost a small green bag with his keys inside. If you find anything, please go to the school office.',
qs:[
{q:'Tom',o:['A notebook','A water bottle','An umbrella'],a:1},
{q:'Anna',o:['A black notebook','A white scarf','A green bag'],a:0},
{q:'Ben',o:['A red umbrella','A water bottle','Keys'],a:0},
{q:'Lucy',o:['A scarf','A bag','An umbrella'],a:0},
{q:'Jack',o:['A green bag','A notebook','A scarf'],a:0}
]},
{id:'l5c',title:'Weekend activities',mono:'Our family has different plans this weekend. My sister is going swimming with her friends on Saturday morning. My brother is helping dad wash the car in the afternoon. I am staying at home to finish a book I am reading. Mum is visiting her friend who lives near the park. In the evening we are all going to watch a film together. On Sunday we will visit my grandparents.',
qs:[
{q:'Sister',o:['Washing the car','Swimming','Reading'],a:1},
{q:'Brother',o:['Helping wash the car','Visiting a friend','Watching a film'],a:0},
{q:'Speaker',o:['Reading a book','Swimming','Going out'],a:0},
{q:'Mum',o:['Visiting a friend','Watching a film','Washing the car'],a:0},
{q:'Whole family',o:['Visiting grandparents','Watching a film','Swimming'],a:1}
]},
{id:'l5d',title:'Where are they from?',mono:'Five new students are in our class this year. Maria comes from Spain and she speaks Spanish at home. Ken is from Japan and he likes drawing comic books. Aisha is from Egypt and she can run very fast. Daniel comes from Germany and he plays the piano. Finally, Sophie is from France and she loves eating cheese. They all say that learning English is fun.',
qs:[
{q:'Maria',o:['Spain','Japan','France'],a:0},
{q:'Ken',o:['Japan','Germany','Egypt'],a:0},
{q:'Aisha',o:['Egypt','France','Spain'],a:0},
{q:'Daniel',o:['Germany','Spain','Japan'],a:0},
{q:'Sophie',o:['France','Egypt','Germany'],a:0}
]},
{id:'l5e',title:'After-school clubs',mono:'There are five clubs at our school. The art club meets on Monday and you need to bring your own paints. The football club is on Tuesday and it finishes at five. The book club meets on Wednesday and everyone must read one book a month. The music club is on Thursday, and you can borrow an instrument from school. Finally, the cooking club is on Friday and you take home what you make.',
qs:[
{q:'Art club',o:['Monday','Tuesday','Friday'],a:0},
{q:'Football club',o:['Wednesday','Tuesday','Thursday'],a:1},
{q:'Book club',o:['Monday','Wednesday','Friday'],a:1},
{q:'Music club',o:['Thursday','Tuesday','Monday'],a:0},
{q:'Cooking club',o:['Friday','Monday','Wednesday'],a:0}
]},
{id:'l5f',title:'Kinds of transport',mono:'Last holiday our family tried different kinds of transport. My dad took the train to work every day because the roads were busy. Mum rode her bike to the market. I went to school by bus with my friend. My sister walked to her dance class because it is very near. On the last day we took a boat to a small island for a picnic.',
qs:[
{q:'Dad',o:['Bike','Train','Bus'],a:1},
{q:'Mum',o:['Bike','Boat','Walked'],a:0},
{q:'Speaker',o:['Bus','Train','Boat'],a:0},
{q:'Sister',o:['Walked','Bus','Train'],a:0},
{q:'Whole family',o:['Boat','Bus','Bike'],a:0}
]}
]);

/* ---------------- Speaking Part 2：话题卡讨论 · 喜好 + 理由 ---------------- */
add('speak2',[
{id:'s2a',topic:'Sports',pics:['A boy playing football in a park','A girl swimming in a pool','A child riding a bike'],qs:['Which of these sports do you like?','Which one is the most fun? Why?','Which one would you like to try? Why?'],model:'I like playing football best because I can play with my friends. I think swimming is good exercise, but I am not very good at it.',tip:'先说喜欢哪一个，再用 because 说理由。'},
{id:'s2b',topic:'Food',pics:['A pizza with cheese and tomatoes','A bowl of fruit salad','A burger and chips'],qs:['Which food do you like most?','Which food is the healthiest? Why?','Which food would you like to cook? Why?'],model:'I like pizza because it tastes great. I think fruit salad is the healthiest because it has a lot of vitamins.',tip:'用 I think ... because ... 说清楚理由。'},
{id:'s2c',topic:'Weekend activities',pics:['Reading a book at home','Playing in a park','Visiting grandparents'],qs:['What do you usually do at weekends?','Which activity do you enjoy most? Why?','What would you like to do next weekend? Why?'],model:'I usually play in the park with my friends. I enjoy it because we run a lot and laugh together.',tip:'先答 usually，再答 Why。'},
{id:'s2d',topic:'School subjects',pics:['A science experiment','A maths book','An English story book'],qs:['Which subject do you like best?','Which subject is the most useful? Why?','Which subject is difficult for you? Why?'],model:'My favourite subject is English because I love reading stories. Maths is useful because we use it every day.',tip:'答案不用长，两句就够：观点 + because。'},
{id:'s2e',topic:'Animals',pics:['A dog playing with a ball','A cat sleeping on a chair','A bird in a tree'],qs:['Which animal do you like most?','Which animal would you like to keep at home? Why?','Which animal is the most interesting? Why?'],model:'I like dogs best because they are friendly and they like playing. I would like to have a dog at home.',tip:'试着加一句比较：more interesting than ...'},
{id:'s2f',topic:'Weather and clothes',pics:['A sunny beach','A rainy street with umbrellas','A snowy park'],qs:['Which weather do you like best?','What do you wear when it is cold? Why?','Which weather do you dislike? Why?'],model:'I like sunny days because I can play outside. When it is cold I wear a warm coat because I do not want to get sick.',tip:'用 When it is ... I ... 句型。'},
{id:'s2g',topic:'Places',pics:['A big library','A swimming pool','A cinema'],qs:['Which place do you visit most?','Which place is the most fun? Why?','Where would you like to go this weekend? Why?'],model:'I visit the library most because I like reading. I think the cinema is the most fun because the films are exciting.',tip:'用 most / most fun 表达最高级。'},
{id:'s2h',topic:'Music',pics:['Playing the piano','Listening to music with headphones','Singing with friends'],qs:['Do you like music?','Which instrument would you like to learn? Why?','When do you listen to music? Why?'],model:'Yes, I love music. I would like to learn the guitar because my friend plays it and it sounds cool.',tip:'先 Yes/No，再展开理由。'},
{id:'s2i',topic:'Travel',pics:['A train station','A plane in the sky','A bus in the countryside'],qs:['Which kind of transport do you like most?','Where would you like to travel? Why?','How do you usually go to school? Why?'],model:'I like travelling by train because I can look out of the window. I would like to visit Japan because I love its food.',tip:'用 would like to 说愿望。'},
{id:'s2j',topic:'Friends and family',pics:['Playing games with friends','Having dinner with family','Helping a parent in the garden'],qs:['Who do you spend most time with?','What do you like doing with your family? Why?','How do you help at home? Why?'],model:'I spend most time with my sister. I like having dinner with my family because we talk about our day.',tip:'用 spend time with / like doing 句型。'},
{id:'s2k',topic:'Birthdays',pics:['A birthday cake with candles','Presents on a table','A party with balloons'],qs:['What do you do on your birthday?','What present would you like? Why?','Which part of a party do you like most? Why?'],model:'On my birthday I have a cake with my family. I would like a new bike because my old one is broken.',tip:'用 would like 加理由。'},
{id:'s2l',topic:'Healthy living',pics:['Running in a park','Eating vegetables','Sleeping in bed'],qs:['How do you keep healthy?','Which is more important: food or exercise? Why?','What do you do when you feel tired? Why?'],model:'I keep healthy by running and eating vegetables. I think exercise is more important because it makes me strong.',tip:'试着用 by + doing 说方法。'}
]);


/* ---------------- 扩充组：把最小的几类从 4–5 组补到 10 组 ---------------- */
add('read1',[
{id:'r1g',title:'食物与餐厅',qs:[
 {t:'Restaurant: children eat free on Sundays. Adults pay normal prices.',q:'What is special on Sundays?',o:['All food is free','Children do not pay','Adults pay half price'],a:1},
 {t:'Fridge: milk until 12 May, eggs until 20 May, cheese until 3 June.',q:'Which food lasts the longest?',o:['Milk','Eggs','Cheese'],a:2},
 {t:'Hi Tom, I cannot come to dinner tonight. I have a test tomorrow. Sorry! Sam',q:'Why can’t Sam come?',o:['He is ill','He has a test','He is travelling'],a:1},
 {t:'Fresh bread every morning from 8 am. Sold out by 10 am.',q:'When should you go to buy bread?',o:['Before 8 am','Between 8 and 10 am','After 10 am'],a:1},
 {t:'Please do not take photos in the restaurant.',q:'What does this say?',o:['You may take photos','Photos are not allowed','Food is not allowed'],a:1},
 {t:'Table for two by the window, please. Non-smoking area.',q:'Where does the speaker want to sit?',o:['By the window','Near the door','Outside'],a:0}
]},
{id:'r1h',title:'天气与衣着',qs:[
 {t:'Sunny today, 22°C. Rain expected tomorrow — take an umbrella.',q:'What should you take tomorrow?',o:['Sunglasses','An umbrella','A hat'],a:1},
 {t:'School: bring warm clothes for the trip. It is cold in the mountains.',q:'Why do students need warm clothes?',o:['It is cold there','It is raining at school','They are going swimming'],a:0},
 {t:'Lost: blue umbrella with a white handle. Reward offered.',q:'What was lost?',o:['A blue bag','A blue umbrella','A white cat'],a:1},
 {t:'Wet floor! Please be careful.',q:'Where might you see this sign?',o:['In a library','In a shop after cleaning','In a park'],a:1},
 {t:'Hi Mia, the picnic is cancelled because of the rain. Let’s meet next week. Anna',q:'Why is the picnic cancelled?',o:['Someone is ill','It is raining','The park is closed'],a:1},
 {t:'Sale: winter coats half price — this week only.',q:'What does the notice say?',o:['Coats are cheaper this week','Coats are free','The shop is closing'],a:0}
]},
{id:'r1i',title:'健康与身体',qs:[
 {t:'Doctor’s office: open Monday–Friday, 9 am–5 pm. No appointments at weekends.',q:'When can you see the doctor?',o:['Any day','Weekdays only','Weekends only'],a:1},
 {t:'Medicine: take one tablet twice a day after food.',q:'How should you take the medicine?',o:['One tablet once a day','Two tablets with water','One tablet two times a day after meals'],a:2},
 {t:'Sports centre closed today because of a problem with the electricity.',q:'Why is it closed?',o:['It is too cold','There is an electricity problem','A match is on'],a:1},
 {t:'Hi, I hurt my leg in football. I am going to the hospital with Mum. Ben',q:'Why did Ben write this?',o:['To say he is injured','To invite a friend','To ask for money'],a:0},
 {t:'Dentist: brush your teeth twice a day for two minutes.',q:'How long should you brush?',o:['One minute','Two minutes','Five minutes'],a:1},
 {t:'Swimming pool: children under five must wear a swim nappy.',q:'Who must wear a swim nappy?',o:['All children','Children under five','Adults'],a:1}
]},
{id:'r1j',title:'科技与媒体',qs:[
 {t:'Library: free Wi-Fi. Ask at the desk for the password.',q:'How do you get the Wi-Fi password?',o:['Buy it','Ask at the desk','Find it online'],a:1},
 {t:'Phone shop: opening soon! New phones at low prices.',q:'What is the shop doing?',o:['Closing','Opening','Moving'],a:1},
 {t:'Please turn off your phone during the film.',q:'Where might you see this?',o:['At the cinema','In a park','At home'],a:0},
 {t:'Computer club meets every Thursday after school. Bring your own laptop.',q:'What must you bring?',o:['A book','A laptop','A phone'],a:1},
 {t:'Hi, I sent you a photo by email. Did you get it? Sam',q:'What did Sam send?',o:['A letter','A photo','A video'],a:1},
 {t:'Website down for repairs today. Sorry for the problem.',q:'Why can’t people use the website?',o:['It is being repaired','It is too slow','It is full'],a:0}
]},
{id:'r1k',title:'出行与问路',qs:[
 {t:'Bus number 5 every 20 minutes. First bus 6 am, last bus 11 pm.',q:'How often does the bus come?',o:['Every 10 minutes','Every 20 minutes','Once an hour'],a:1},
 {t:'Train to London: platform 3, leaves at 9:40.',q:'Which platform is the train on?',o:['3','9','40'],a:0},
 {t:'Taxi stand outside the station. Pay by cash or card.',q:'How can you pay?',o:['Only cash','Only card','Cash or card'],a:2},
 {t:'Road closed ahead. Use the next street on the left.',q:'What should drivers do?',o:['Stop and wait','Turn left at the next street','Drive straight on'],a:1},
 {t:'Hi, I am at the airport. My flight is at 3 pm. See you tonight! Dad',q:'Where is Dad now?',o:['At home','At the airport','At work'],a:1},
 {t:'Cycle hire: £5 for two hours. Helmet included.',q:'What is included in the price?',o:['A helmet','A map','Food'],a:0}
]}
]);
add('read2',[
{id:'r2e',topic:'Three favourite apps',texts:[
 {k:'A',t:'I use this app every morning to check the weather. It tells me if it will rain and what to wear. It is free and easy to use.'},
 {k:'B',t:'This app helps me learn new English words. I play a short game every day and I remember the words much better now.'},
 {k:'C',t:'I take photos with this app and make them look beautiful. I send them to my grandparents who live in another city.'}],
qs:[
 {q:'Which app do you use to check the weather?',a:0},{q:'Which app helps with English?',a:1},
 {q:'Which app do you use for photos?',a:2},{q:'Which app is used every morning?',a:0},
 {q:'Which app sends pictures to family?',a:2},{q:'Which app is a game?',a:1},{q:'Which app is free?',a:0}]},
{id:'r2f',topic:'Three weekend jobs',texts:[
 {k:'A',t:'On Saturday I help my dad in the garden. We pull out weeds and water the plants. It is hard work but the garden looks great.'},
 {k:'B',t:'I clean my room on Sunday morning and then I wash the car with my mum. I like making things clean and tidy.'},
 {k:'C',t:'Every weekend I help at my neighbour’s shop for two hours. I put things on the shelves and say hello to customers.'}],
qs:[
 {q:'Who works in a garden?',a:0},{q:'Who washes a car?',a:1},{q:'Who works in a shop?',a:2},
 {q:'Who helps a neighbour?',a:2},{q:'Who works with a parent in the garden?',a:0},
 {q:'Who likes things tidy?',a:1},{q:'Who works for two hours?',a:2}]},
{id:'r2g',topic:'Three school trips',texts:[
 {k:'A',t:'Last term we visited a farm. We saw cows and sheep and we made butter. I loved feeding the small animals.'},
 {k:'B',t:'Our class went to a castle near the sea. A guide told us about a king who lived there 800 years ago. The views were amazing.'},
 {k:'C',t:'We walked to the forest behind our school and collected leaves. Our teacher showed us how to identify different trees.'}],
qs:[
 {q:'Which trip was to a farm?',a:0},{q:'Which trip was to a castle?',a:1},{q:'Which trip was to a forest?',a:2},
 {q:'Where did they make butter?',a:0},{q:'Where did they learn about a king?',a:1},
 {q:'Where did they collect leaves?',a:2},{q:'Which trip was near the sea?',a:1}]},
{id:'r2h',topic:'Three ways to keep fit',texts:[
 {k:'A',t:'I run in the park three times a week. I started slowly, but now I can run for thirty minutes without stopping.'},
 {k:'B',t:'I go swimming with my sister every Tuesday. The water helps my legs and I sleep better on swimming days.'},
 {k:'C',t:'I dance at home with my mum after dinner. We watch videos on TV and move for twenty minutes. It is really fun.'}],
qs:[
 {q:'Who runs in the park?',a:0},{q:'Who goes swimming?',a:1},{q:'Who dances at home?',a:2},
 {q:'Who exercises three times a week?',a:0},{q:'Who swims with a sister?',a:1},
 {q:'Who watches videos to exercise?',a:2},{q:'Who sleeps better after exercise?',a:1}]},
{id:'r2i',topic:'Three birthday presents',texts:[
 {k:'A',t:'My uncle gave me a camera for my birthday. I take it everywhere and I am learning to take better photos.'},
 {k:'B',t:'I got a book about space from my grandparents. I read it in one weekend and now I want to be an astronaut.'},
 {k:'C',t:'My best friend gave me a football. It is my favourite present because we play together every Saturday.'}],
qs:[
 {q:'Who got a camera?',a:0},{q:'Who got a book?',a:1},{q:'Who got a football?',a:2},
 {q:'Which present came from grandparents?',a:1},{q:'Which present is used every Saturday?',a:2},
 {q:'Who wants to be an astronaut?',a:1},{q:'Which present came from an uncle?',a:0}]},
{id:'r2j',topic:'Three kinds of weather',texts:[
 {k:'A',t:'In summer it is hot and sunny here. We go to the beach and eat ice cream. Sometimes it is too hot to play outside.'},
 {k:'B',t:'In winter it is cold and sometimes it snows. I wear a thick coat and boots. I love making a snowman with my brother.'},
 {k:'C',t:'In autumn it rains a lot and the leaves change colour. I like walking in the park with an umbrella and wellies.'}],
qs:[
 {q:'Which season is hot?',a:0},{q:'Which season is cold?',a:1},{q:'Which season is rainy?',a:2},
 {q:'When do people eat ice cream?',a:0},{q:'When can you make a snowman?',a:1},
 {q:'When do leaves change colour?',a:2},{q:'When do you need wellies?',a:2}]}
]);
add('list1',[
{id:'l1e',title:'Food and drink',qs:[
 {mono:'I would like a cup of tea, please. No sugar.',q:'What does the person want?',o:['☕ Tea without sugar','🍵 Tea with sugar','🥛 Milk'],a:0},
 {mono:'The cake is too sweet. I prefer the bread.',q:'What does the speaker choose?',o:['🍰 Cake','🍞 Bread','🍎 Fruit'],a:1},
 {mono:'Can I have the fish and chips, please?',q:'What is the person ordering?',o:['🍕 Pizza','🍟 Fish and chips','🍔 Burger'],a:1},
 {mono:'It is too hot. I will have some cold water.',q:'What will the speaker drink?',o:['☕ Hot tea','💧 Cold water','🧃 Juice'],a:1},
 {mono:'I am full. I cannot eat any more rice.',q:'How does the speaker feel?',o:['Hungry','Full','Thirsty'],a:1}
]},
{id:'l1f',title:'Clothes and shopping',qs:[
 {mono:'These shoes are too small. Do you have a bigger size?',q:'What does the speaker want?',o:['👟 Bigger shoes','👕 A shirt','🧦 Socks'],a:0},
 {mono:'I like the blue jacket, but it is too expensive.',q:'What is the problem?',o:['Wrong colour','Too expensive','Wrong size'],a:1},
 {mono:'Can I try on this red dress?',q:'What does the speaker want to do?',o:['👗 Try the dress','💰 Pay','🎁 Wrap it'],a:0},
 {mono:'I will take the black bag and the white hat.',q:'What does the speaker buy?',o:['👜 Bag and hat','👟 Shoes','👕 Shirt'],a:0},
 {mono:'The shop closes at six, so we must hurry.',q:'Why must they hurry?',o:['Shop closes at six','It is raining','Bus is coming'],a:0}
]},
{id:'l1g',title:'At home',qs:[
 {mono:'Please turn off the light when you leave the room.',q:'What should you do?',o:['💡 Turn off the light','🚪 Close the door','🪟 Open the window'],a:0},
 {mono:'My keys are on the table next to the phone.',q:'Where are the keys?',o:['🔑 On the table','In a bag','By the door'],a:0},
 {mono:'The cat is sleeping under the chair.',q:'Where is the cat?',o:['🐱 Under the chair','On the bed','In the garden'],a:0},
 {mono:'I need to wash my hands before dinner.',q:'What does the speaker need to do?',o:['🧼 Wash hands','🍽️ Set the table','🛏️ Make the bed'],a:0},
 {mono:'Can you open the window? It is hot in here.',q:'Why open the window?',o:['🪟 It is hot','It is cold','It is dark'],a:0}
]},
{id:'l1h',title:' colours and shapes',qs:[
 {mono:'I want the big green box, not the small red one.',q:'Which box does the speaker want?',o:['📦 Big green box','Small red box','Big red box'],a:0},
 {mono:'Draw a circle inside the square, please.',q:'What should you draw?',o:['⭕ Circle in a square','Square in a circle','A triangle'],a:0},
 {mono:'The blue car is faster than the yellow one.',q:'Which car is faster?',o:['🚗 Blue car','Yellow car','Both'],a:0},
 {mono:'I like the long pencil, not the short one.',q:'Which pencil does the speaker like?',o:['✏️ Long pencil','Short pencil','Red pencil'],a:0},
 {mono:'Put the white cup on the round table.',q:'Where does the cup go?',o:['☕ On the round table','On a square table','On a shelf'],a:0}
]},
{id:'l1i',title:'School things',qs:[
 {mono:'I need a ruler and a rubber for maths.',q:'What does the speaker need?',o:['📏 Ruler and rubber','Book and pen','Bag'],a:0},
 {mono:'My notebook is in my schoolbag, not on the desk.',q:'Where is the notebook?',o:['📓 In the schoolbag','On the desk','At home'],a:0},
 {mono:'The bus leaves at eight, so do not be late.',q:'When does the bus leave?',o:['🚌 At eight','At nine','At ten'],a:0},
 {mono:'We have music after lunch on Friday.',q:'When is music?',o:['🎵 Friday after lunch','Monday morning','Friday before lunch'],a:0},
 {mono:'Please open your books to page twenty.',q:'What should students do?',o:['📖 Open books at page 20','Close books','Stand up'],a:0}
]}
]);
add('list3',[
{id:'l3e',title:'Planning a picnic',dialog:'Girl: Where shall we have the picnic?\nBoy: How about the park near the river?\nGirl: Good idea. What should we take?\nBoy: I will bring sandwiches and some fruit. Can you take a drink?\nGirl: Yes, I will take some juice. What time shall we meet?\nBoy: At ten o’clock, at the park gate.\nGirl: Great. See you there!',
qs:[
{q:'Where will they have the picnic?',o:['In the park near the river','At the beach','At school'],a:0},
{q:'What will the boy bring?',o:['Sandwiches and fruit','Juice','Cake'],a:0},
{q:'What will the girl bring?',o:['Juice','Sandwiches','Water'],a:0},
{q:'What time will they meet?',o:['At ten','At nine','At eleven'],a:0},
{q:'Where will they meet?',o:['At the park gate','At the river','At home'],a:0}
]},
{id:'l3f',title:'Buying a present',dialog:'Assistant: Can I help you?\nGirl: Yes, I am looking for a present for my mum.\nAssistant: How about this blue scarf?\nGirl: It is nice, but she has got a blue one. Have you got a red one?\nAssistant: Yes, here you are. It is twelve pounds.\nGirl: Perfect. I will take it. Thank you!',
qs:[
{q:'Who is the present for?',o:['The girl’s mum','The girl’s sister','The assistant'],a:0},
{q:'What do they buy?',o:['A scarf','A hat','A bag'],a:0},
{q:'Why not the blue one?',o:['Mum has a blue one','It is too expensive','It is small'],a:0},
{q:'How much is the scarf?',o:['£12','£20','£2'],a:0},
{q:'What colour do they buy?',o:['Red','Blue','Green'],a:0}
]},
{id:'l3g',title:'A school project',dialog:'Teacher: Your project about animals is due next Friday.\nBoy: Can we work in pairs?\nTeacher: Yes, you can. But each of you must write something.\nBoy: My friend will draw the pictures and I will write the text. Is that OK?\nTeacher: Yes, that is fine. Please use the library books for information.\nBoy: Thank you, Miss.',
qs:[
{q:'When is the project due?',o:['Next Friday','Next Monday','Today'],a:0},
{q:'Can they work together?',o:['Yes','No','Only at school'],a:0},
{q:'What will the friend do?',o:['Draw pictures','Write text','Read books'],a:0},
{q:'What will the boy do?',o:['Write the text','Draw pictures','Buy books'],a:0},
{q:'Where should they find information?',o:['Library books','The internet','A shop'],a:0}
]},
{id:'l3h',title:'At the doctor',dialog:'Doctor: Hello, Jack. What is the matter?\nJack: I have a headache and my throat hurts.\nDoctor: How long have you felt like this?\nJack: Since yesterday evening.\nDoctor: Do you have a temperature?\nJack: I think so. I feel hot.\nDoctor: Take this medicine twice a day and rest. You will feel better soon.',
qs:[
{q:'What is wrong with Jack?',o:['Headache and sore throat','Broken leg','Stomach ache'],a:0},
{q:'When did it start?',o:['Yesterday evening','This morning','Last week'],a:0},
{q:'How often should he take the medicine?',o:['Twice a day','Once a day','Three times'],a:0},
{q:'What else should he do?',o:['Rest','Run','Eat ice cream'],a:0},
{q:'Where is Jack?',o:['At the doctor’s','At school','At home'],a:0}
]},
{id:'l3i',title:'Weekend plans',dialog:'Mum: What do you want to do this weekend?\nGirl: Can we visit Grandma on Saturday?\nMum: Yes, in the morning. In the afternoon, your swimming class is at three.\nGirl: Oh yes! Can I play with my friend on Sunday?\nMum: Sure, but please be home before dinner.\nGirl: Thanks, Mum!',
qs:[
{q:'Who will they visit on Saturday?',o:['Grandma','A friend','The teacher'],a:0},
{q:'What is at three on Saturday?',o:['Swimming class','A film','Dinner'],a:0},
{q:'What does the girl want on Sunday?',o:['Play with a friend','Go shopping','Visit Grandma'],a:0},
{q:'When must she be home on Sunday?',o:['Before dinner','At noon','At three'],a:0},
{q:'Who is talking?',o:['Mum and girl','Two friends','Teacher and student'],a:0}
]},
{id:'l3j',title:'A lost bag',dialog:'Girl: Excuse me, I have lost my bag.\nMan: What does it look like?\nGirl: It is red with a white star on the front.\nMan: Where did you lose it?\nGirl: On the bus, I think. I was on the number 12.\nMan: Let me check. Is this yours?\nGirl: Yes! Thank you so much!',
qs:[
{q:'What does the bag look like?',o:['Red with a white star','Blue with a cat','Black with a star'],a:0},
{q:'Where did she lose it?',o:['On the bus','At school','In a shop'],a:0},
{q:'Which bus was she on?',o:['Number 12','Number 20','Number 2'],a:0},
{q:'Who helps her?',o:['A man','A teacher','A friend'],a:0},
{q:'Does she find the bag?',o:['Yes','No','Not said'],a:0}
]}
]);

window.EXAM_FULL_LOADED=true;
})();
