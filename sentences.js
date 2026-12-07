// Four curated contexts per learning item. Korean translations constrain the referent.
import {items} from './data.js';
const bank={
i:[
[['___ am a student.','나는 학생이야.'],['___ like music.','나는 음악을 좋아해.'],['___ can swim.','나는 수영할 수 있어.'],['___ have a dog.','나는 개를 키워.']],
[['This is ___ bag.','이것은 나의 가방이야.'],['___ name is Seongwon.','나의 이름은 성원이야.'],['Look at ___ shoes.','나의 신발을 봐.'],['That is ___ desk.','저것은 나의 책상이야.']],
[['Please help ___.','나를 도와줘.'],['She likes ___.','그녀는 나를 좋아해.'],['Come with ___.','나와 함께 와.'],['He is looking at ___.','그는 나를 보고 있어.']],
[['This bag is ___.','이 가방은 나의 것이야.'],['That bike is ___.','저 자전거는 나의 것이야.'],['The red hat is ___.','빨간 모자는 나의 것이야.'],['These shoes are ___.','이 신발들은 나의 것이야.']]],
'you-s':[
[['___ are kind.','너는 친절해.'],['___ look happy.','너는 행복해 보여.'],['___ can do it.','너는 그것을 할 수 있어.'],['___ have a nice smile.','너는 멋진 미소를 지녔어.']],
[['Is this ___ book?','이것은 너의 책이니?'],['I like ___ hat.','나는 너의 모자가 좋아.'],['What is ___ name?','너의 이름은 뭐니?'],['This is ___ seat.','이것은 너의 자리야.']],
[['I like ___.','나는 너를 좋아해.'],['We can help ___.','우리는 너를 도울 수 있어.'],['This gift is for ___.','이 선물은 너를 위한 거야.'],['I will call ___.','나는 너에게 전화할 거야.']],
[['This book is ___.','이 책은 너의 것이야.'],['The blue pen is ___.','파란 펜은 너의 것이야.'],['That seat is ___.','저 자리는 너의 것이야.'],['These gloves are ___.','이 장갑들은 너의 것이야.']]],
he:[
[['___ is my friend.','그는 나의 친구야.'],['___ plays soccer.','그는 축구를 해.'],['___ has a cat.','그는 고양이를 키워.'],['___ can cook.','그는 요리할 수 있어.']],
[['This is ___ bike.','이것은 그의 자전거야.'],['___ name is Tom.','그의 이름은 톰이야.'],['I like ___ story.','나는 그의 이야기가 좋아.'],['Look at ___ drawing.','그의 그림을 봐.']],
[['I know ___.','나는 그를 알아.'],['She is talking to ___.','그녀는 그에게 말하고 있어.'],['We can see ___.','우리는 그를 볼 수 있어.'],['This gift is for ___.','이 선물은 그를 위한 거야.']],
[['This bike is ___.','이 자전거는 그의 것이야.'],['That cap is ___.','저 모자는 그의 것이야.'],['The green bag is ___.','초록 가방은 그의 것이야.'],['These books are ___.','이 책들은 그의 것이야.']]],
she:[
[['___ is a singer.','그녀는 가수야.'],['___ likes apples.','그녀는 사과를 좋아해.'],['___ can dance.','그녀는 춤출 수 있어.'],['___ has a rabbit.','그녀는 토끼를 키워.']],
[['That is ___ hat.','저것은 그녀의 모자야.'],['___ name is Jane.','그녀의 이름은 제인이야.'],['I like ___ song.','나는 그녀의 노래가 좋아.'],['These are ___ shoes.','이것들은 그녀의 신발이야.']],
[['We can see ___.','우리는 그녀를 볼 수 있어.'],['I know ___.','나는 그녀를 알아.'],['Please help ___.','그녀를 도와줘.'],['This letter is for ___.','이 편지는 그녀를 위한 거야.']],
[['That hat is ___.','저 모자는 그녀의 것이야.'],['This notebook is ___.','이 공책은 그녀의 것이야.'],['The yellow bag is ___.','노란 가방은 그녀의 것이야.'],['These pencils are ___.','이 연필들은 그녀의 것이야.']]],
it:[
[['___ is a robot.','그것은 로봇이야.'],['___ looks new.','그것은 새것처럼 보여.'],['___ has four wheels.','그것은 바퀴가 네 개 있어.'],['___ can move fast.','그것은 빠르게 움직일 수 있어.']],
[['Look at ___ wheels.','그것의 바퀴들을 봐.'],['___ color is blue.','그것의 색은 파란색이야.'],['I can see ___ screen.','나는 그것의 화면을 볼 수 있어.'],['___ name is Robo.','그것의 이름은 로보야.']],
[['I can fix ___.','나는 그것을 고칠 수 있어.'],['Look at ___.','그것을 봐.'],['We can move ___.','우리는 그것을 옮길 수 있어.'],['Please bring ___.','그것을 가져다줘.']],[]],
we:[
[['___ are a team.','우리는 한 팀이야.'],['___ like English.','우리는 영어를 좋아해.'],['___ can help.','우리는 도울 수 있어.'],['___ have a plan.','우리는 계획이 있어.']],
[['This is ___ room.','이것은 우리의 방이야.'],['___ teacher is kind.','우리의 선생님은 친절해.'],['Look at ___ garden.','우리의 정원을 봐.'],['That is ___ school.','저것은 우리의 학교야.']],
[['Please join ___.','우리와 함께해 줘.'],['She knows ___.','그녀는 우리를 알아.'],['This cake is for ___.','이 케이크는 우리를 위한 거야.'],['Come with ___.','우리와 함께 와.']],
[['This room is ___.','이 방은 우리의 것이야.'],['That tent is ___.','저 텐트는 우리의 것이야.'],['The big table is ___.','큰 탁자는 우리의 것이야.'],['These balls are ___.','이 공들은 우리의 것이야.']]],
'you-p':[
[['___ are great players.','너희들은 멋진 선수들이야.'],['___ can work together.','너희들은 함께 일할 수 있어.'],['___ look excited.','너희들은 신나 보여.'],['___ have good ideas.','너희들은 좋은 생각들을 갖고 있어.']],
[['These are ___ seats.','이것들은 너희들의 자리야.'],['___ team is strong.','너희들의 팀은 강해.'],['I like ___ project.','나는 너희들의 프로젝트가 좋아.'],['Where is ___ classroom?','너희들의 교실은 어디니?']],
[['We will help ___.','우리는 너희들을 도와줄 거야.'],['I can hear ___.','나는 너희들의 소리를 들을 수 있어.'],['These gifts are for ___.','이 선물들은 너희들을 위한 거야.'],['We want to meet ___.','우리는 너희들을 만나고 싶어.']],
[['These seats are ___.','이 자리들은 너희들의 것이야.'],['Those bags are ___.','저 가방들은 너희들의 것이야.'],['This project is ___.','이 프로젝트는 너희들의 것이야.'],['The red balls are ___.','빨간 공들은 너희들의 것이야.']]],
they:[
[['___ are my friends.','그들은 나의 친구들이야.'],['___ play tennis.','그들은 테니스를 쳐.'],['___ can sing.','그들은 노래할 수 있어.'],['___ have a dog.','그들은 개를 키워.']],
[['These are ___ shoes.','이것들은 그들의 신발이야.'],['This is ___ house.','이것은 그들의 집이야.'],['___ teacher is here.','그들의 선생님이 여기 있어.'],['I like ___ idea.','나는 그들의 생각이 좋아.']],
[['I know ___.','나는 그들을 알아.'],['Please help ___.','그들을 도와줘.'],['We can hear ___.','우리는 그들의 소리를 들을 수 있어.'],['This food is for ___.','이 음식은 그들을 위한 거야.']],
[['These shoes are ___.','이 신발들은 그들의 것이야.'],['This house is ___.','이 집은 그들의 것이야.'],['Those bikes are ___.','저 자전거들은 그들의 것이야.'],['The blue tent is ___.','파란 텐트는 그들의 것이야.']]]
};
export const sentences=items.flatMap(item=>bank[item.group][item.c].map(([text,translation],v)=>({id:`${item.id}-s${v}`,itemId:item.id,text,translation})));
