// What a game means. Who came out of nowhere, who is losing his spot, who the quarterback trusts, and what it does to the season.
// Every thread starts from something that really happened, remembers last week, and only comes back when the story has moved.
// A line is a little conversation: text~reply~reply. T: F: R: S: D: V: is who says it (teller, film, rob, stat, dana, a rival fan). A: is the first person again, B: is the first one who replied.
const TH={
// ---- somebody nobody knew about ----
hid1:[
"Who is {x}? I had to look him up during the game, and he finished with {g}~He's the {role}. He's been here the whole time~A:Well, he's not a secret now",
"I'll admit it, I had never said the name {x} out loud before today. {g}. I've said it about forty times now~It's fun to say when he keeps catching everything",
"{xf}. {g}. Where has this guy been~On the depth chart, behind {u}~A:Not for long",
"F:{x} is the one I keep going back to. He's listed as the {role}, and {n} went to him like he was the first option.~Do you think it was the plan or did {n} just find him~A:I think {n} found him, and I think he'll look there again next week.",
"T:I did four hours of homework on {c} this week and I didn't write {x}'s name down once. That's on me. {g}.~You and every team in the league",
"So nobody is going to talk about {x}? {g} from a guy most of us couldn't pick out of a lineup~We're talking about him right now~A:Louder please",
"{x} had {g} and the announcers sounded as surprised as I was~{n} didn't look surprised. He threw it like he knew",
"R:{x}! Everybody say it with me! {x}! I've got a whole show tomorrow and I had to ask my producer how to spell it!~It's spelled {g}",
"The next team is going to spend all week on {u}, and {x} is going to be standing there wide open again~That's the best part. Now they have to guard both",
"V:Who is {x} and why was nobody guarding him~Because your coaches had never heard of him either",
"S:{x} today: {g}. I looked for a game like that on his record and I couldn't find one.~So this is the best day of his career~A:It looks that way, yes.",
"Every good quarterback has a guy he made famous. I think {n} just found his~After one game?~A:Ask me again in a month",
"{x} got {cy} yards today and I'd bet half this city still doesn't know his number. It's {num}~Ordering it right now",
"If {x} is for real, this whole offense changes. You can't put two people on anybody~Big if. One game~A:I know. Let me have it",
"{age} years old, from {h}, and today everybody learned his name. Good for {xf}~I hope somebody back in {h} had this on",
"I want to know what {n} saw in {x} before the rest of us did~You'd have to ask him~A:I'd love to ask him. {g}"],
hid2:[
"{x} did it again. {g}. Once is a surprise and twice is a receiver~I said it was a fluke last time and I'd like to apologize",
"I thought teams would be ready for {x} now. {g}. They weren't~They were ready. He's just good",
"F:Second time now with {x}. Teams had film on him this time and he still finished with {g}. That's the part that matters.~So he's real~A:I'm getting there. Yes.",
"T:I called {x} a nice story a while ago. I want to change that. He's a nice player.",
"At what point do we stop saying {x} came out of nowhere? He's right there. He's open. {n} keeps finding him~He has {sT} now. He's somewhere",
"{x} with {n}: {sT}. That's from the {role}. How is he still the {role}~Great question for {co}",
"R:I TOLD you about {x}! I didn't, actually! But I'm telling you now! {g}!",
"Remember when {x} was the answer to a trivia question? {g}. He's the answer to third down now~That wasn't very long ago~A:I know. It's wonderful",
"You can see {n} trusts {x} now. The ball comes out before he even turns around~That's hours of work, not luck",
"V:Okay, I know who {x} is now. I wish I didn't~Welcome. It gets worse for you",
"S:{x} has {sT} from {n} this season. He's supposed to be the {role}.",
"The question isn't whether {x} is good anymore. It's what you do with {u}~You keep both. That's the whole point~A:Somebody still has to start"],
hid3:[
"Remember when we were asking who {x} was? {sT}. Nobody's asking now~I was there from the first game~A:Everybody says that now",
"T:I'll say it. {x} is the best story on this team, and it isn't close. Three times now he's done this.",
"{x} went from a name I had to look up to the first guy I look for on every play. {g}~{n} does the same thing",
"F:At this point {x} gets covered like a top receiver. He saw it all day and still finished with {g}.~What does that do for everybody else~A:It opens up the whole other side of the field.",
"Pay {x}. Pay him today. Every week you wait it costs more~He's not going anywhere~A:That's what people say right before a guy goes somewhere",
"R:{x} isn't a surprise anymore! He's a PROBLEM! He's everybody else's problem!",
"We're going to tell people we watched {x} before anybody knew him, and nobody's going to believe us~I kept my posts. I have proof",
"{n} and {x}. Nobody had that on their list before the season, and now it's the first thing other teams have to stop"],
hidq:[
"{x} had {g} today after everything he's been doing. I think teams know his name now~That means somebody else should've been open~A:Exactly. That's the next step for {n}",
"F:They took {x} away today. That's what happens when you put good games on film. Now he has to show he can beat it.",
"Quiet day for {x}. I still think he's for real~One slow game. Relax~A:I am relaxed. I'm just saying it out loud",
"T:Here's where we find out about {x}. Anybody can do it when nobody is looking. Now they're looking.",
"Did anybody else notice {x} barely saw the ball today? After the run he's been on?~They put a guy on top of him all game. It happens when you're good",
"Welcome to being known, {x}. They had a plan for him today~So next week {n} looks at him and throws it to {u}"],
cb:[
"Remember when everybody gave up on {x}? {g}. He didn't give up~I did. I'm sorry {x}",
"T:{x} had a bad year last year and nobody let him forget it. {g} today. I hope he enjoys tonight.",
"{x} is back. I don't know where he went last season, but he's back. {g}~Healthy, happy, and {n} is throwing it to him",
"F:{x} looks like himself again. {g}. Last season {n} and him never got going, and today it was easy.",
"I had {x} off my list after last year. {g}. He's back on the list~He never needed your list",
"R:{x}! Where have you BEEN! {g}! Don't ever leave me again!"],
// ---- a job is up for grabs ----
battle:[
"{x} or {u}? Over the last few games {x} has {l3} yards and {u} has {u3}. I don't see how it's a question~{u} has done it for years. You don't bench a guy over three weeks~A:I'm not benching him. I'm saying {x} goes first",
"F:The thing to watch in {c} is the order of the receivers. {x} is playing better than {u} right now, and {co} has to see it.~What happens to {u}~A:He gets easier matchups. That might be good for him.",
"{u} has to feel it. {x} is right behind him and he isn't slowing down~Competition is good~A:Tell that to {u}",
"T:When I played, you could tell who the quarterback wanted in the game. {n} wants {x} in the game. That usually ends one way.",
"I like {u} a lot. I have his jersey. But {x} should be starting over him and I think I've known it for two weeks~I have the same jersey and the same problem",
"S:Last few games. {x}: {l3} yards. {u}: {u3} yards. One of them is listed ahead of the other, and it isn't the one you'd think.",
"Honestly I hope {u} and {x} push each other all year. That's how you end up with two great receivers~Or one who's mad~A:Or one who's mad, yes",
"R:{u}! Look behind you! {x} is coming and he's got his hand out for that job! I LOVE this!",
"The best thing that could happen to {u} is {x}. He'll either get better or get passed~I think he already got passed",
"If you're {co}, do you make the change now or let {u} answer first?~Let him answer. He's earned one week~A:One week. Okay. I'm counting",
"{n} keeps looking {x}'s way, and {u} keeps running good routes for nothing. Somebody's going to say something~As long as we're winning nobody will~A:And if we lose one?",
"{u} is {ua} and {x} is {age}. You can do the rest yourself~That's cold~A:It's the league"],
battleP:[["Who should be ahead on the depth chart right now?",["{x}","{u}"]],["If it's third down and you need it, who are you throwing to?",["{x}","{u}"]],["{x} or {u}. Who has the better rest of the season?",["{x}","{u}"]]],
promo:[
"D:{c} is moving {xf} ahead of {uf} on the depth chart, starting this week.~He earned it. {sT}~How's {u} taking it~A:I'm told the two of them were the last ones off the practice field.",
"D:It's official. {x} is now ahead of {u} in {c}. A few weeks ago he was an afterthought.~The quarterback picked him and the coach agreed",
"D:{co} made the change today. {x} moves up, {u} moves down a spot.~Finally~I feel bad for {u}. He didn't do anything wrong~That's how good {x} has been"],
promo2:[
"{x} took {u}'s job and he did it by catching everything {n} threw at him. That's how it's supposed to work~And {u} will get easier coverage now. Everybody wins~{u} didn't win",
"So {x} starts now. Think about where he was when this season began~Nobody could tell you his number",
"T:Watch {u} these next few weeks. Losing your job tells people who you are. I've seen it go both ways.",
"{n} did that. You throw a guy the ball enough and the coaches have to notice him~{x} did that. {n} just helped",
"What happens the first time {x} drops one and {u} is standing on the sideline~Then we have a show"],
ans:[
"{u} heard everything we said about {x}. {ug}. That's an answer~Everybody quiet now~I'd like to keep both of them please",
"Did you see {u} today? {ug}. That's a man who knows somebody wants his job~Thank you {x}, honestly",
"F:{u} responded. {ug}. Competition did exactly what you hope it does.~So who starts~A:Today, him. Ask me again next week.",
"T:I said {u} would either get better or get passed. {ug}. He got better.",
"I was ready to give {u}'s spot to {x} and then he goes and has {ug}. I don't know anything",
"{x} pushed him and {u} pushed back. This is the best thing going on this team right now"],
// ---- a quarterback and his guy ----
conn:[
"That's {tdw} touchdowns from {n} to {x} this season. Everybody in the stadium knows it's coming~And nobody can stop it~A:And nobody can stop it",
"{n} and {x} have {tdw} touchdowns together now. They don't even look at each other anymore. He just throws it~That's trust",
"Some quarterbacks and receivers just get each other. {n} to {x}, {tdw} touchdowns, and it looks easier every week",
"F:I went through all {tdw} of the {n} to {x} touchdowns. They see the same thing at the same time. You can't coach that. It comes from hours together.",
"S:{n} to {x}, this season: {sT}. Those two are just getting started.",
"R:{n} to {x}! {tdw} times now! Put them on the same billboard! Put them on the same CAR!",
"If you're playing us, you have one job. Don't let {n} find {x}. That's {tdw} touchdowns from people who knew that and still couldn't do it",
"V:I'm so tired of {n} and {x}~{tdw} times. We aren't tired at all",
"T:I had one receiver like that my whole career. One. {n} already has his, and it's {x}.~Who was yours~A:Another time. I get emotional.",
"What happens to this offense if {x} ever gets hurt~Why would you type that~A:I'm just asking~Delete it"],
conn3:[
"Three games in a row now that {x} has shown up big for {n}. That isn't a hot streak. That's the offense~The other team's whole plan is {x} and it still isn't enough",
"{x} the last three games: {l3} yards. {n} found his guy and he isn't letting go~Would you",
"F:Three straight good ones for {x}. What I like is that {n} isn't forcing it. {x} keeps being in the right place.",
"You can tell {n} and {x} talk all week. Three games in a row they've been on the same page~I want to be on that page",
"T:Three weeks running it's {x}. A defense will sell out to stop that soon, and then we'll learn what {n} does next."],
first:[
"First touchdown from {n} to {x}. I have a feeling we're going to lose count~I'll count. That's one",
"Write this down. {n} to {x}, touchdown number one. I think that's the start of something~You say that about everybody~A:I'm right about some of them",
"{n} had never thrown a touchdown to {x} before today. Now everybody has to guard him down there too",
"That {n} to {x} touchdown matters more than people think. It means there's one more guy you can't leave alone"],
win:[
"Game on the line, and {n} went to {x}. That tells you everything about who he trusts~And {x} caught it, which tells you why",
"T:Forget the stats. When you need one throw to win it, who do you look for? Today {n} looked for {x}.",
"{x} caught the one that won it. I don't care what he does the rest of the year. He's mine now~{n} threw it. Share",
"F:On the play that won it, {n} never looked anywhere but {x}. Every defense in the league is going to write that down.~Does that worry you~A:A little. But you still have to stop it.",
"R:{n} to {x} to WIN it! That's a statue! That's two statues, holding hands!"],
third:[
"Third down, {x}. Third down again, {x} again. {n} has a favorite when it matters~Everybody in the building knew and he still got open",
"S:{n} went to {x} on third down and got the first down {t3} times today. That's who he trusts.",
"F:Third down tells you who a quarterback believes in. For {n} today it was {x}, {t3} times.",
"Some guys get the long ones. {x} gets the ones that keep you on the field, and {n} knows it~I'll take the second guy every time",
"T:{x} moved the chains {t3} times on third down. A quarterback will love you forever for that."],
boy:[
"{n} and {x} got drafted on the same night, and today it was {x} in the end zone with {n} running down there after him~Same night, same team. You can't make that up",
"Two guys walked into that building together not knowing anybody. Now {n} to {x} is how {c} scores",
"Every time {x} scores he looks for {n} first. That's his best friend~I'm fine. I'm not crying at a football game",
"T:People ask what chemistry is. Two kids drafted the same night, by the same team, scoring together. That's what it is.",
"If {c} ever splits up {n} and {x} I'm done with this team~They wouldn't~A:They'd better not",
"{n} was picked {pk} and {x} came a few rounds later, and now they have {ctd} touchdown{cs} together. Good night of work by {c}"],
duo:[
"{x}: {g}. {y}: {yg}. Who exactly are you supposed to cover~Neither. You just go home",
"We have two receivers now. Two. {x} had {g} and {y} had {yg}~I remember when we had zero",
"F:{x} and {y} both went off today. If you help on one, {n} finds the other. That's how you build an offense.",
"T:Pick one, {x} or {y}. That's the choice {n} gave them today and there wasn't a right answer.",
"Is {x} the number one or is it {y}?~Yes~A:That isn't an answer~It is in {c}",
"R:{x}! {y}! Both of them! Same game! Somebody call the fire department!"],
star:[
"{x} had {g} and nobody's even surprised. That's how good he's been~We're spoiled",
"{n} and {x} again. {g}. When it's close, that's where the ball is going and everybody knows it",
"F:{x} finished with {g}. {n} gave him chances early and he kept getting more.",
"S:{x}: {g}. He has {sT} from {n} this season.",
"What a day for {x}. {g}. {y} had room all day because of it~That's the part people miss",
"T:You want to know what makes a young quarterback good? Having {x} on the other end. {g} today.~He still has to throw it~A:He does, and he did.",
"V:We had two guys on {x} and he still had {g}~Try three",
"R:{x}! {g}! If you've got him and you're not throwing it to him, you should lose your license!"],
lead:[
"{x} was the one guy {n} could count on today. {g}~Then who's the second guy~A:That's what I'd like to know",
"F:{x} led the way with {g}. {c} needs somebody else to join him.",
"{g} for {x} today. Not a big day, but he was where he was supposed to be every time {n} looked",
"T:{n} kept going back to {x}. {g}. When things aren't working, a quarterback goes to the guy he trusts.",
"{x} had {g} and nobody is going to mention it, so I'm mentioning it~Good. He earned a mention",
"If {n} and {x} can turn {g} into a hundred yards every week, this is a different team~That's the whole question with this offense",
"Who do you want {n} building around? I'm saying {x}. {g} today and he made it look simple~I'd give {y} a longer look~A:Then make your case",
"S:{x} was {n}'s top target by yards today. {g}.",
"Quiet day all around, but watch {x}. {g}. He's getting closer to a big one"],
// ---- the other side of it ----
cold:[
"{x} got the ball {tg} today. He's our best receiver. Help me understand~{n} took what was open~A:Then somebody get {x} open",
"Is anybody going to ask about {x}? {tgc}. That can't happen",
"F:{x} was quiet today, {tgc}. Some of that was coverage and some of it was {n} not looking that way.",
"T:If I had {x} and only threw his way {tg}, I'd expect to hear about it on the plane. I hope {n} goes and finds him first.",
"I don't think {x} cares as long as we win. I think~Receivers care~A:I know they care",
"R:You have {x}! You have him! He's RIGHT THERE! Throw it to him!",
"Who was getting the ball instead of {x}? {y}, mostly. {yg}~So they doubled {x} and {y} got loose. That's good quarterbacking~A:Or it's a problem by Friday"],
coldw:[
"Two weeks in a row now that {x} has hardly seen the ball. Something's going on with him and {n}~They're fine~A:You don't know that",
"F:That's back to back quiet games for {x}. Defenses are taking him away and {c} hasn't found the answer yet.",
"T:I'd get {x} the ball on the first play next week. Any throw. Two quiet weeks is long enough for a receiver to start wondering.",
"{x} went from our best player to somebody I forget is on the field, and it's been two weeks~{n} has to fix that. It's on him"],
off:[
"{n} threw it to {x} {tgn} times and they connected {crn}. They weren't on the same page at all~It happens. Get in early on Tuesday and fix it",
"F:{n} and {x} were off all day, {cro}. It looked like timing to me, and timing can be fixed in a week.",
"T:{n} was {cro} to {x}. Either {n} trusts him too much or the two of them need more time together. I think it's the second one.",
"Something's off with {n} and {x}. {cro} today~Whose fault is it~A:Both of them would say theirs, and that's why it'll get fixed"],
lean:[
"{x} had {cy} of {n}'s {py} passing yards. I love him, but what happens the day somebody takes him away~Then we find out who else can play",
"F:More than half of the passing game went through {x} today. It works until a team decides it won't.",
"T:{n} has to find a second guy. {x} was {cy} of {py} yards. Good teams will see that and they'll put two men on him.",
"Everything goes through {x} right now and I'm a little nervous about it~It's working~A:I know it's working. That's why I'm nervous"],
spread:[
"{n} got the ball to everybody today. {lst}. How do you plan for that~You don't",
"F:What I liked most was how many people {n} used. {lst}. Nobody could sit on one guy.",
"{lst}. That's a lot of happy people in one locker room~Everybody eats",
"T:The best quarterbacks don't have a favorite. They have whoever's open. Today that was {lst}."],
run:[
"{x} ran for {ry} yards, and {n}'s whole day got easier because of it~A running game is a young quarterback's best friend",
"F:{x} had {ry} on the ground. Watch the linebackers step up on every fake after that. {n} was throwing behind them all day.",
"{x} is the reason this offense works and nobody ever says it. {ry} yards today~I say it. I say it every week",
"T:Everybody will talk about {n}. I'd start with {x}. {ry} yards, and the clock kept moving.",
"R:{ry} yards for {x}! Feed him! Feed him and then let {n} throw it over everybody's head!",
"If {x} keeps running like that, teams have to bring an extra guy down. And then {w} is alone outside~That's the whole plan right there"],
rank:[
"S:{x} is now {rk} in the whole league in receiving yards.~The same {x}?~A:The same {x}.",
"Somebody check this for me. {x} is {rk} in the league in receiving yards~Checked. It's right",
"{x} is {rk} in the league in receiving yards, and {n} is throwing them. People outside {c} are going to have to learn both names",
"T:{rk} in the league in receiving. That's where {x} is right now. If he keeps it up, people are going to be voting for him."],
pace:[
"S:{x} is on pace for {pc} yards this season.~Is that good~A:That's very good.",
"At this rate {x} finishes with {pc} yards. Think about what that does for him. Think about what it does for {n}",
"{x} is on his way to {pc} yards. I had him down for about three hundred~We all did"],
pre:[
"Small thing from a preseason game, but {n} and {x} looked like they'd been doing it for years. {g}~If {n} makes this team I want those two out there together",
"{x} had {g} with {n} throwing. The backups never get talked about, so I'm talking about them~I'm listening",
"F:Watch {n} and {x} in these preseason games. {g} today. There's something there.",
"Keep an eye on {x}. {g} from {n} tonight. Somebody is about to be the guy nobody saw coming",
"Everybody's watching the quarterbacks and I'm watching {x}. {g}. {n} found him every time it mattered"],
fx:["{n} didn't even hesitate. He knew {x} would be there","{x} has to be the first read next week","That's what it looks like when two guys trust each other","{x} was waving for it before the snap, I swear","If {x} keeps doing that, nobody else on this team gets covered","{n} looked at {x} and that was that","{x} makes {n} better and {n} makes {x} better","You could see {n} wanted {x} the whole way","Every defense is going to have {x} on the first page now","Who's supposed to cover {x}? I'm asking for next week's opponent","{x} ran that like he knew something","More of {n} to {x} please. All of it","{x} bailed him out a little there","{n} gave {x} a chance and {x} took it","That's the throw you only make to somebody you trust","I didn't think {x} could do that. I think he can do that now","Now imagine a full year of {n} and {x}","{x} is going to want that ball every time now","They've clearly talked about that one","Watch how fast {x} gets up and points at {n}"],
fb:["Drafted the same night. I love those two","Of course it was {x}. It's always {x} with those two","That's {n}'s best friend out there","They came in together and they're doing it together","{x} always finds him after. Every time"],
fi:["Was {x} even open","{d} read it the whole way","He'll want that one back","{n} never saw {d}","That was for {x} and everybody knew it, including {d}","Throw it away next time. It's allowed","{d} has been waiting for that throw all day"],
// ---- what it does to the season ----
up1:[
"D:With that win, {c} moves into first place in the division at {rec}.~First place. Say it again~A:First place.",
"We're in first. {rec}. I've refreshed the standings six times~I did it from the parking lot",
"{c} is in first place, and {n} is the quarterback. If you had told me that in the summer I would've laughed at you~I did tell you~A:And I did laugh",
"T:First place changes things. Nobody circles you when you're third. Everybody circles you now.",
"First place at {rec}. Now {d2} has to chase us for once"],
dn1:[
"D:{c} drops out of first. {d1} now leads the division at {dr}.~That one hurt",
"There goes first place. {d1} is {dr} and we're {rec}~There's time~A:There's always time until there isn't",
"T:That's the cost of a loss like that. {d1} is in front now, and {c} has to play them with no room for a mistake.",
"We had the division and we handed it to {d1} today"],
poUp:[
"S:Before the game I had {c} at {p0} to make the playoffs. Now it's {p1}. That's how much this one mattered.",
"That win took us from {p0} to {p1} to make the playoffs. One game~I didn't know I was supposed to be this nervous about it",
"F:People will look back at this one. {p0} to {p1} for the playoffs in one afternoon.",
"The playoffs went from maybe to probably today. {p1}. I'm going to need everybody to stay healthy~Don't say that out loud"],
poDn:[
"S:{c} was at {p0} to make the playoffs this morning. It's {p1} now.~I didn't need to know that",
"That loss cost us. {p0} down to {p1} for the playoffs~Then win the next two~A:Yes. Simple. Thank you",
"T:You don't get that one back. {c} went from {p0} to {p1}, and the schedule doesn't care how you feel about it.",
"Everybody's talking about the throws. I'm looking at the playoffs going from {p0} to {p1}"],
good:[
"We just beat a {ol} team. {o} is good. What does that make us~Better than {o}",
"T:{o} came in {ol}. That's the win I needed to see before I took {c} seriously. I'm taking them seriously.",
"F:{o} is a real team, and {c} didn't win by luck. {n} was {line}.",
"{o} was {ol} and we beat them {s}. Everybody who said we haven't played anybody, hello~I said that. Hello",
"R:{o} was {ol}! WAS! Past tense! We did that!",
"If we see {o} again it'll be in the playoffs, and they'll remember this one~Good. I want them to"],
badl:[
"{o} was {ol} and we lost to them. Good teams don't lose that game~Good teams lose that game once~A:Then that was our once",
"T:{c} can beat anybody and lose to anybody. {o} came in {ol}. That's what a young team looks like.",
"Losing to {o} is going to matter in December. Nobody will remember the score, but it'll be sitting there in the standings",
"F:{o} had no business being in that game, and {c} let them hang around. That's the lesson."],
win3:[
"{sn} wins in a row, and the thing that changed is {n} to {x}~I think it's the defense~A:It can be both. I'm in a good mood",
"That's {sn} straight. I keep waiting for somebody to figure out {n} and {x}, and nobody has",
"T:{sn} in a row. At some point you stop asking if {c} is good and start asking how good.",
"S:{c} has won {sn} straight. Playoff chances are up to {p1}."],
los3:[
"{sn} losses in a row. I still believe in {n}, but {co} has to change something~Like what~A:Get {x} the ball. Start there",
"T:{sn} straight losses. People are going to look at {n}, and some of them are going to look at {co}.",
"F:{sn} in a row now. {c} can't get into a rhythm early, and then {n} has to chase the game.",
"{sn} straight. If {bk} gets a start next week I won't even be surprised~It isn't {n}'s fault~A:It never is, and then it's somebody's"],
next:[
"Next up is {no}, and that means {x} against {cb}. That's one of the best corners in the league~I already bought snacks for that one specifically",
"F:{x} gets {cb} next week. If he wins that one, there's no more debate about him.~And if he loses it~A:Then {n} needs somebody else to step up.",
"T:I can't wait for {x} against {cb} next week. One of them is going to have a long plane ride.",
"Nobody's been able to cover {x} lately. {cb} gets his turn next week~{cb} isn't nobody~A:Neither is {x}. Not anymore",
"Everybody enjoying {x}? Great. {cb} and {no} are next~You couldn't give us one night"],
show:[
"D:{c} and {no} play next week with first place on the line. {rec} against {nr}.~Clear the whole day",
"Next week is {no}, and it's for first place. This is what we wanted~I didn't know it would feel like this~A:Like what~Sick",
"T:{c} against {no} next week for the division. We'll learn more about {n} in that one than we have all year.",
"Win next week against {no} and the division is ours to lose. Lose and we're chasing them"],
mvp:[
"{n} is {mr} in the MVP race now. {c} has never felt like this~{m1} is still the one to beat~A:For now",
"T:Put {n} in the MVP talk. I have him {mr}, and {m1} should be looking over his shoulder.",
"S:{n} is up to {mr} in the MVP race. He still needs wins more than he needs stats.",
"If {n} wins MVP, {x} should get to hold it on weekends~He earned at least a Tuesday"],
mvp1:["{n} is the favorite to win MVP. Our {n}~I need a minute","T:I have {n} first for MVP this week. I didn't think I'd be typing that this year.","S:{n} is now first in the MVP race, ahead of {m2}.~Ahead of {m2}?~A:Ahead of {m2}.","So {n} is the MVP favorite, which means every defense from now on treats him like one~Let them"],
job:[
"Is it time to talk about {bk}? I don't want to. I'm just asking~No~Maybe~A:That's two different answers",
"T:{n} has had a rough couple of weeks, and {bk} is standing right there. {co} has to at least think about it.",
"F:{n} isn't seeing the field well right now. {bk} would be a safer choice, but I don't think he'd be a better one.",
"Everybody asking for {bk}, think about what that does to {n}. You don't get his confidence back in a week~You don't get the season back either"],
picks:[
"{pkw} interceptions, and one of them is going to follow {n} into next week. Teams will sit on those throws now~Then pump fake it and go deep",
"F:{pkw} picks. {n} was throwing into places he didn't throw into earlier this year. Somebody's going to have to slow him down.",
"T:{n} threw {pkw} interceptions, and here's what matters. Does he throw the next one scared? We find out next week."],
hot:[
"Best three games in a row {n} has ever played. {c} isn't hiding him anymore. They're leaning on him",
"F:{n} over the last three games is a different quarterback. He knows where he's going before the snap, and {x} knows it too.",
"T:Go back to what I said about {n} early on. Now look at his last three games. One of us got better and it wasn't me.",
"{n} is playing so well right now that we're arguing about his receivers instead of him~That's the best kind of argument"]};
// ---- what the men themselves say when you walk up to them ----
const THSAY={
 hot:["My phone had three hundred messages after the last game. One guy asked if I'm the {xl} who fixed his sink.",
  "Somebody asked me for a picture at the store today. I looked behind me to see who he meant.",
  "People are saying my name on TV now. My mom records all of it, even the parts where they say it wrong.",
  "You know nobody threw me the ball before you got here, right? I don't forget that.",
  "They're covering me different now. Like they know who I am. I kind of like it.",
  "I read what they're saying online. You told me not to. I read every word."],
 up:["I've got the spot now. I talked to {u} first, before anybody. He shook my hand and told me not to get comfortable.",
  "First on the list. I took a picture of the depth chart. Don't tell anybody I did that."],
 low:["Everybody wants to talk about {x}. He's good. I'm not blind. But I'm not done either.",
  "I see {x} back there. I was him once. Throw it my way this week and I'll remind people.",
  "They asked me about {x} again today. I said he earned it. I meant it, and I hated it."],
 dn:["So {x} starts now. I'm not going to pout about it. But when you need one, I'm still open.",
  "I've been told I'm behind {x} now. It's strange hearing it out loud. Just keep looking my way."]};
const THANS={hot:["You earned all of it|m12|Keep throwing it and I'll keep earning it.","Don't let it change you|m6 t1|It won't. I still take the middle seat."],
 up:["Now let's go win with it|m12|Yes sir. First one's coming to me, right?","You were always the guy|m10|You're the only one who said that before this week."],
 low:["I'm still looking for you|m14|That's all I needed to hear.","Then go take it back|m8 t1|Watch me."],
 dn:["You're still my guy|m14|I'll be open. You just look.","He earned it|m2|I know he did. Doesn't make it fun."]};
const THREADS=(()=>{
const P=()=>season.pro,T=i=>season.teams[i==null?season.user:i],ln=p=>p.name.split(' ').slice(1).join(' ')||p.name;
const W=['no','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],nw=n=>W[n]||String(n),Nw=n=>{const s=nw(n);return s[0].toUpperCase()+s.slice(1)},th=i=>`${i}${i%10===1&&i!==11?'st':i%10===2&&i!==12?'nd':i%10===3&&i!==13?'rd':'th'}`,OR=['first','second','third','fourth','fifth'];
const ln2=(c,y,t)=>c?`${c} catch${c===1?'':'es'} for ${y} yard${y===1?'':'s'}${t?t===1?' and a touchdown':` and ${t} touchdowns`:''}`:'no catches';
const ROLE={WR1:'top receiver',WR2:'second receiver',WR3:'third receiver',TE:'tight end',RB:'running back'},SL=['WR1','WR2','WR3','TE','RB'];
/** what we remember: every man's games with you this year, and how far his story has come */
function S(){const p=P(),s=p.th||(p.th={lv:{},told:{},kn:{},b:{}});if(s.yr!==season.year||s.t!==season.user){const old=s.g||{};for(const n in old)if(old[n].reduce((a,x)=>a+x[3],0)>=500||(s.lv[n]||0)>1)s.kn[n]=1;s.b0={};s.cold={};for(const n in s.kn){const y=old[n]?old[n].reduce((a,x)=>a+x[3],0):null;if(y!=null&&y<330)s.cold[n]=1}s.yr=season.year;s.t=season.user;s.g={};s.lv={};s.told={};s.pos=null;s.po=null;s.mv=99;s.bat=null;s.pr=-9}return s}
const sum=(L,i)=>(L||[]).reduce((a,x)=>a+x[i],0);
const tot=(s,n,i)=>sum(s.g[n],i)+(((s.b0||{})[n]||[])[i]||0);
/** a career that was already going when this was added: count what he did before */
function loaded(){const p=P();if(p.th||!PRO.isStart())return;const s=S();for(const k of SL){const q=T().roster[k],z=q&&q.s||{};if(z.rec)s.b0[q.name]=[0,z.tg||0,z.rec||0,z.cy||0,z.ctd||0]}}
const lead=()=>season.teams.map((t,i)=>i).filter(i=>T(i).conf===T().conf&&T(i).div===T().div).sort(rankCmp);
const men=()=>SL.map(k=>({k,q:T().roster[k]})).filter(x=>x.q);
const known=(q,k,s)=>s.kn[q.name]||q.ovr>=84||(k==='WR1'&&q.ovr>=77)||(k==='RB'&&q.ovr>=78);
let now=null;
/** read the game once, before anybody posts about it */
function after(R){now=null;const p=P(),s=S();if(!R.played||!R.x||!R.x.rc)return;const d=R.d||{},f=clamp((d.pa||0)/33,.55,1.4),H=[],add=(k,w,v,o)=>H.push({k,w,v:v||{},...o});
  const M=men().map(x=>{const g=R.x.rc[x.q.name]||[0,0,0,0,0];return{...x,n:x.q.name,l:ln(x.q),tg:g[0],rec:g[1],yd:g[2],td:g[3],ry:g[4]||0}});
  const base=m=>{const q=m.q,L=s.g[m.n]||[],c=tot(s,m.n,2),i=+m.k[2],u=m.k==='WR2'||m.k==='WR3'?M.find(z=>z.k==='WR'+(i-1)):null,y=M.filter(z=>z!==m&&z.rec).sort((a,b)=>b.yd-a.yd)[0];
    return{x:m.l,xf:m.n,g:ln2(m.rec,m.yd,m.k==='RB'?0:m.td),cy:m.yd,role:ROLE[m.k],num:q.num,age:q.age,h:String(q.home||'').split(',')[0],u:u?u.l:'',uf:u?u.n:'',ua:u?u.q.age:'',sT:(L.length>1||(s.b0||{})[m.n])&&c?ln2(c,tot(s,m.n,3),tot(s,m.n,4)):'',ctd:tot(s,m.n,4),cs:tot(s,m.n,4)===1?'':'s',tdw:nw(tot(s,m.n,4)),l3:sum(L.slice(-3),3),u3:u?sum((s.g[u.n]||[]).slice(-3),3):'',y:y?y.l:'',yg:y?ln2(y.rec,y.yd,y.k==='RB'?0:y.td):'',tg:m.tg===0?'zero times':m.tg===1?'once':m.tg===2?'twice':nw(m.tg)+' times',tgc:m.tg===0?'no throws went his way all day':m.tg===1?'one throw went his way all day':`${nw(m.tg)} throws went his way all day`,tgn:nw(m.tg),crn:m.rec===0?'zero times':m.rec===1?'once':m.rec===2?'twice':nw(m.rec)+' times',cro:`${m.rec} for ${m.tg}`,ry:m.ry}};
  for(const m of M)if(m.k==='RB'&&m.ry>=75)s.kn[m.n]=1;
  const big=m=>m.k==='RB'?m.yd>=70*f:m.yd>=82*f&&m.rec>1||m.rec>=4&&m.yd>=38&&(d.pa||0)<20||m.td&&m.yd>=46*f||m.td>=2;
  if(R.pre){const m=M.filter(x=>x.k!=='RB').sort((a,b)=>b.yd+b.td*25-a.yd-a.td*25)[0];if(m&&(m.td||m.yd>=32)&&m.rec)add('pre',8,base(m),{m});now={H};return}
  if(R.role!=='start'){now={H:team(R,s,d,null,[])};return}
  for(const m of M)(s.g[m.n]||(s.g[m.n]=[])).push([R.wk,m.tg,m.rec,m.yd,m.td]);
  const rk=season.teams.flatMap(t=>['WR1','WR2','WR3','TE'].map(k=>t.roster[k])).filter(Boolean).sort((a,b)=>(b.s.cy||0)-(a.s.cy||0)),won=(R.pl||[]).find(c=>c.cat==='win'&&c.w);
  let hot=null;
  for(const m of M){const L=s.g[m.n],v=base(m),B=big(m),kn=known(m.q,m.k,s),lv=s.lv[m.n]||0,tl=s.told[m.n]||(s.told[m.n]={}),ctd=v.ctd,o={m};
    if(B&&kn&&m.k!=='RB'&&(s.cold||{})[m.n]&&!tl.cb){tl.cb=1;add('cb',9.5,v,o)}
    else if(B&&!kn){const l=Math.min(3,lv+1);if(lv<3){s.lv[m.n]=l;add('hid'+l,12-l*.6,v,o);if(l===3)s.kn[m.n]=1}}
    else if(B&&m.k!=='RB')add('star',(tl.st===R.wk-1?3:5)+Math.min(3,m.yd/60)+m.td*.5,v,o),tl.st=R.wk;
    else if(lv>=2&&m.rec<=1&&!B&&!tl.q){tl.q=1;add('hidq',5.5,v,o)}
    if(m.td&&m.k!=='RB'){const ms=[12,10,8,6,5,4,3].find(z=>ctd>=z);if(ms&&(tl.c||0)<ms){tl.c=ms;add('conn',8+ms*.2,v,o)}else if(!(s.ev||{})[m.n]&&L.length>2&&!(B&&!kn))add('first',4.5,v,o);(s.ev||(s.ev={}))[m.n]=1;if(m.q.boy&&(wk(s,'boy')>=3)){add('boy',7,{...v,pk:'at number '+p.me.pick},o)}}
    if(L.length>=3&&L.slice(-3).every(x=>x[4]||x[3]>=48*f)&&(R.wk-(tl.s||-9))>=5&&m.k!=='RB'){tl.s=R.wk;add('conn3',7,v,o)}
    if(won&&won.w===m.l)add('win',11,v,o);const t3=(R.ps&&R.ps.t3||{})[m.l]||0;if(t3>=3||t3===2&&(d.pa||0)<22)add('third',6.5,{...v,t3:nw(t3)},o);
    if(m.k==='WR1'&&(d.pa||0)>=10&&m.tg<=((d.pa||0)<20?1:2)&&m.rec<=1){const pv=L[L.length-2];if(pv&&pv[1]<=3&&pv[2]<=1)add('coldw',8,v,o);else add('cold',6,v,o)}
    if(m.tg>=5&&m.rec/m.tg<=.34&&m.k!=='RB')add('off',5.5,v,o);
    if(m.yd>=70*f&&m.yd>(d.py||0)*.55&&(d.pc||0)>=6)add('lean',4.5,{...v,py:d.py},o);
    if(m.k==='RB'&&m.ry>=90&&wk(s,'run')>=3){s.at.run=season.week;add('run',5+m.ry/50,v,o)}
    const i=rk.indexOf(m.q);if(R.wk>=4&&i>=0&&i<6&&(tl.r==null||i<tl.r)&&B){tl.r=i;add('rank',7.5-i*.3,{...v,rk:i?th(i+1):'first'},o)}
    const gp=L.length,pc=gp?Math.round(sum(L,3)/gp*17/10)*10:0;if(R.wk>=6&&gp>=5&&pc>=1000&&!kn&&!tl.p||R.wk>=6&&gp>=5&&pc>=1300&&!tl.p){tl.p=1;add('pace',6,{...v,pc:pc.toLocaleString('en-US')},o)}
    if(m.k!=='RB'&&(!hot||v.l3>hot.v.l3))hot={m,v}}
  const WR=M.filter(m=>m.k!=='RB'&&big(m)).sort((a,b)=>b.yd-a.yd);if(WR.length>1)add('duo',7.5,{...base(WR[0]),y:WR[1].l,yg:ln2(WR[1].rec,WR[1].yd,WR[1].td)},{m:WR[0]});
  const ct=M.filter(m=>m.rec>=2).sort((a,b)=>b.rec-a.rec);if(ct.length>=4&&!WR.length&&(R.win||R.g>.5))add('spread',4.5,{lst:ct.slice(0,4).map(m=>m.l).join(', ').replace(/, ([^,]*)$/,' and $1')});
  if(!H.length||!H.some(h=>h.m&&['hid1','hid2','hid3','star','conn','conn3','win','cb','third','duo','pace','rank'].includes(h.k))){const m=M.filter(z=>z.k!=='RB'&&z.rec).sort((a,b)=>b.yd-a.yd)[0];if(m&&m.yd>=25&&m.rec>1)add('lead',6.5,base(m),{m})}
  // two men, one job
  fight(R,s,M,base,big,add);
  now={H:H.concat(team(R,s,d,hot,M)),hot}}
const wk=(s,k)=>season.week-((s.at||(s.at={}))[k]??-9);
/** the man behind is outplaying the man ahead. If it lasts, the coach makes the switch for real */
function fight(R,s,M,base,big,add){const b=s.bat;
  if(b){const x=M.find(m=>m.n===b.x),u=M.find(m=>m.n===b.u);if(x&&u&&+x.k[2]===+u.k[2]+1){const v=base(x),X=s.g[x.n].slice(-3),U=s.g[u.n].slice(-3),xd=sum(X,3),ud=sum(U,3);
      if(big(u)&&u.yd>x.yd){add('ans',9,{...v,ug:ln2(u.rec,u.yd,u.td)},{m:u});s.bat=null;return}
      if(R.wk>=3&&R.wk-b.w>=1&&xd>ud*1.2&&xd-ud>=35&&!u.q.inj){const sl=x.k,gp=u.q.ovr-x.q.ovr;x.q.ern=[season.year,Math.max(1,gp+1)];if(u.q.ern)u.q.ern=null;MATES.grow(x.q,x.q.ovr+(gp>2?3:2));if(T().roster[sl]!==x.q){R.promo=[x.n,u.n];s.pr=R.wk;s.bat=null;s.did={x:x.n,u:u.n,w:season.week};const V={...v,role:ROLE[u.k]};add('promo',20,V,{m:x});add('promo2',12,V,{m:u})}return}
      if(xd<ud*.9){s.bat=null;return}if(R.wk-b.l>=2&&x.yd>u.yd){b.l=R.wk;add('battle',8,v,{m:x,poll:Math.random()<.35})}return}s.bat=null}
  if(R.wk-s.pr<4)return;for(const k of['WR3','WR2']){const x=M.find(m=>m.k===k),u=M.find(m=>m.k==='WR'+(+k[2]-1));if(!x||!u)continue;const X=s.g[x.n].slice(-3),U=s.g[u.n].slice(-3);if(X.length<2||!(s.lv[x.n]||x.q.boy||known(x.q,k,s)))continue;const xd=sum(X,3),ud=sum(U,3);if(xd>=70&&xd>ud*1.35&&x.yd>=u.yd){s.bat={x:x.n,u:u.n,w:R.wk,l:R.wk};add('battle',9.5,base(x),{m:x,poll:Math.random()<.3});return}}}
/** standings, playoffs, who is next, who is watching */
function team(R,s,d,hot,M){const H=[],add=(k,w,v,o)=>H.push({k,w,v:v||{},team:1,...o}),me=season.user,p=P(),reg=season.phase==='regular'&&!R.po;if(!reg)return H;const wkN=season.week,D=lead(),pos=D.indexOf(me),hv=hot?{x:hot.m.l}:{},bk=PRO.room().find(q=>q!==p.me),st=R.role==='start',oi=season.teams.findIndex(t=>t.abbr===R.oa),or_=season.rec[oi];
  const po=NEWS.race().po[me],pc=x=>x>.985?'almost certain':x<.02?'almost nothing':Math.round(x*100)+' percent',gv={...hv,p1:pc(po)};
  if(wkN>=3&&s.pos!=null){if(pos===0&&s.pos>0&&R.win)add('up1',9.5,{d2:T(D[1]).city});else if(pos>0&&s.pos===0&&!R.win)add('dn1',9)}
  if(wkN>=5&&s.po!=null&&Math.abs(po-s.po)>=.1&&po>=s.po===R.win&&!R.tie)add(R.win?'poUp':'poDn',6+Math.abs(po-s.po)*14,{p0:pc(s.po),p1:pc(po)});s.pos=pos;s.po=po;
  if(or_&&wkN>=4&&!R.tie){const w=or_.w-(R.win?0:1),l=or_.l-(R.win?1:0),x=w/Math.max(1,w+l);if(R.win&&x>=.62)add('good',7,{ol:`${w}-${l}`});if(!R.win&&x<=.34)add('badl',7,{ol:`${w}-${l}`})}
  let sn=0;for(let i=wkN-1;i>=0;i--){const g=((season.results||[])[i]||[]).find(x=>x.h===me||x.a===me);if(!g)continue;const w=(g.h===me?g.hs-g.as:g.as-g.hs)>0;if(w!==R.win)break;sn++}if(sn>=3&&wk(s,'sn')>=3&&st){s.at.sn=wkN;add(R.win?'win3':'los3',7+sn*.2,{...gv,sn:nw(sn),bk:bk?ln(bk):''})}
  const m=nextMatch();if(m&&!m.pre){const n=m.h===me?m.a:m.h,N=T(n),cb=N.roster.CB1,nr=recStr(n);if(wkN>=6&&D.slice(0,2).includes(n)&&D.slice(0,2).includes(me)&&Math.abs(season.rec[n].w-season.rec[me].w)<=1)add('show',9,{no:N.city,nr});else if(st&&hot&&hot.v.l3>=90&&cb&&cb.ovr>=83&&wk(s,'nx')>=3){s.at.nx=wkN;add('next',6.5,{...hv,no:N.city,cb:ln(cb)})}}
  if(st&&wkN>=5){const A=NEWS.awards('mvp'),i=A.findIndex(x=>x.p===p.me);if(i===0&&s.mv!==0)add('mvp1',10,{...hv,m2:A[1].p.name});else if(i>0&&i<5&&i<s.mv)add('mvp',8-i*.3,{...hv,mr:OR[i],m1:A[0].p.name});if(i>=0)s.mv=i}
  if(st){const L=STORY.X().last.slice(0,3),G=L.map(x=>x.g);if(R.g<.4&&G.length>1&&G[1]<.42&&p.trust<50&&bk&&wk(s,'job')>=3){s.at.job=wkN;add('job',7.5,{bk:ln(bk)})}if((d.pint||0)>=2)add('picks',6.5,{pkw:nw(d.pint)});if(G.length===3&&G.every(x=>x>.62)&&wk(s,'hot')>=5){s.at.hot=wkN;add('hot',7,hv)}}
  return H}
/** the four or five things worth talking about tonight: no more than two about one man, no more than two about the standings */
function top(n){if(!now)return[];const c={},o=[];for(const h of now.H.map(h=>({...h,z:h.w+Math.random()*1.2})).sort((a,b)=>b.z-a.z)){const k=h.team?'team':h.m?h.m.l:'all';if((c[k]||0)>=2)continue;c[k]=(c[k]||0)+1;o.push(h);if(o.length>=n)break}const s=S();o.sort((a,b)=>(a.team?1:0)-(b.team?1:0)||b.z-a.z);for(const h of o)if(h.k==='boy')wk(s,'boy'),s.at.boy=season.week;return o}
/** one true thing to say under a post about a play */
function fact(c){const s=S(),q=c.w&&men().find(x=>ln(x.q)===c.w),p=P(),n=ln(p.me),me=p.me.s||{};
  const V={x:c.w||'',n,d:c.d||'',g:c.g},g=k=>BUZZ.line(k,V);
  if(c.cat==='int')return[(me.pint||0)>1?pick([`That's ${nw(me.pint)} interceptions this season`,`${Nw(me.pint)} now. They add up`]):`That's his first one this season. He's allowed`,g('t_fi')].filter(Boolean);
  if(!q){if(['rtd','sneak','scr','slip'].includes(c.cat)&&(me.ry||0)>40)return[pick([`He has ${me.ry} rushing yards this season`,`${me.ry} yards on the ground now. From the quarterback`]),`Now every defense has to keep somebody home for that`];return[]}
  const L=s.g[q.q.name]||[],t=tot(s,q.q.name,4),y=tot(s,q.q.name,3),x=c.w,o=[];if(L.length>1){if(t>1&&c.td)o.push(pick([`That's ${nw(t)} touchdowns from ${n} to ${x} now`,`${nw(t)[0].toUpperCase()+nw(t).slice(1)} touchdowns for those two this season`]));if(y>90)o.push(pick([`${x} is up to ${y} yards this season`,`${y} yards already for ${x}. Keep going`,`That puts ${x} at ${y} for the year`]));if(q.k==='WR3')o.push(pick([`From the third receiver, by the way`,`And he's third on the depth chart`]));if(q.k==='TE')o.push(pick([`Nobody ever covers the tight end. Never change`,`Throw it to the tight end more`]))}
  const z=Math.random()<.5&&g(q.q.boy?'t_fb':'t_fx');if(z)o.push(z);return o}
const talk=q=>{const s=S(),d=s.did;if(d&&season.week-d.w<=2){if(d.x===q.name&&!d.a){return['up',{u:d.u.split(' ').slice(1).join(' ')},()=>d.a=1]}if(d.u===q.name&&!d.b)return['dn',{x:d.x.split(' ').slice(1).join(' ')},()=>d.b=1]}
  if(s.bat&&s.bat.u===q.name&&!s.bat.s)return['low',{x:s.bat.x.split(' ').slice(1).join(' ')},()=>s.bat.s=1];const l=s.lv[q.name]||0,t=s.told[q.name]||(s.told[q.name]={});if(l&&(t.h||0)<l)return['hot',{xl:ln(q)},()=>t.h=l];return null};
/** the lines live with everybody else's, so nothing repeats until all of them have been used */
for(const k in TH)SAY['t_'+k]=TH[k];
const pair=(a,b)=>{const s=S(),f=n=>men().find(z=>z.q.name===n),x=f(a),y=f(b);if(!x||!y)return null;const L=n=>(s.g[n]||[]).slice(-3),r=(t,i)=>[t,String(sum(L(a),i)),String(sum(L(b),i))];return{a:{n:a,fc:x.q.fc,age:x.q.age},b:{n:b,fc:y.q.fc,age:y.q.age},rows:[r('Catches, last 3 games',2),r('Yards',3),r('Touchdowns',4)]}};
/** who you have been throwing to */
const share=()=>{const s=S(),L=men().map(z=>[ln(z.q),tot(s,z.q.name,2),tot(s,z.q.name,3)]).filter(z=>z[1]).sort((a,b)=>b[2]-a[2]).slice(0,4);return L.length>2?{list:L.map((z,i)=>[z[0],String(z[1]),String(z[2]),i?0:1]),head:['','Catches','Yards']}:null};
return{loaded,after,top,fact,talk,pair,share,S,get now(){return now}}})();
