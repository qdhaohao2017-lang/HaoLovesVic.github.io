// poem
var words=[
    '很高兴出席你的17岁',
    'Comment se études?',
    '宝贝，你好漂亮',
    '记得第一次和你牵手，在创智谷回家的路上',
    '我喜欢你的翘臀',
    '记得和你的初吻，在课下的楼梯间',
    '口里含一块糖，以后尝到这个味道就会想起你',
    '早已不记得那颗糖的味道，却永远忘不掉当时羞涩的你',
    '运动的你好飒',
    'this is my babe',
    '与君重逢',
    '一日不见兮',
    '思之若狂',
    '好想回到那个夏天',
    '趴在桌子上偷偷看你',
    '偷偷表白一个叫帅帅的女孩',
    '你曾是我人生中的一道彩虹',
    '更高兴出席你的24岁',
    '我见青山多妩媚',
    '料青山见我也应如是',
    '你笑起来真可爱',
    '像个17岁的孩子',
    '三笑徒然当一痴',
    '人生若只如初见',
    '我余光中都是你',
    '人生自是有情痴',
    '此恨不关风与月',
    '因为你，我多少适应了这个世界',
    '你是我见过最聪明的女孩',
    '我们一起庆祝了3000天！',
    '我喜欢你戴墨镜的样子',
    '今夜何夕',
    '见此良人',
    '愿我如星君如月',
    '夜夜流光相皎洁',
    '情不所起',
    '一往而深',
    '你哈哈笑得时候，嘴咧得真大',
    '入骨相思知不知',
    '18岁离开你，不以为然',
    '25岁的分别，让我刻骨铭心',
    '晚上打呼噜吵醒你，你会嘟着嘴',
    '吃mochi的时候，你满脸骄傲',
    '难过的时候，你总喜欢戴着帽子，敲可爱！',
    '生活中你处处维护我，像一个超人',
    '你叫我宝宝的时候，向家人一样',
    '宝宝想你了',
    '我喜欢叫你Berber',
    '月落星沉',
    '霞姿月韵',
    '喜上眉梢',
    '醉后不知天在水',
    '满船星梦压星河',
    '我们一起爬山啊',
    '你对花园里的各种小动物总是很有爱心，像它们的大姐姐一样',
    '以后再也不在被窝放屁了！我保证',
    '谢谢你送我的辣椒花，它好漂亮，好辣',
    '比起吃辣，我更喜欢看你吃辣',
    '唯梦闲人不梦君',
    '我们一起做瑜伽啊',
    '猛猛喝水的你，吃辣不行，喝水第一',
    '谢谢你第一次帮我搬家',
    '人间颜色如尘土',
    '若非群玉山头见',
    '会向瑶台月下逢',
    '沉鱼落雁鸟惊喧',
    '羞花闭月花愁颤',
    '解释春风无限恨',
    '某个春天，我们还会再见吧',
    '我想你了'
];
function randomNum(min,max){
    var num = (Math.random()*(max-min+1)+min).toFixed(2);
    return num;
}
function init(){
    let container = document.querySelector('.container');
    let f = document.createDocumentFragment();
    words.forEach(w=>{
    let word_box = document.createElement('div');
    let word = document.createElement('div');
        word.innerText = w;
        word.classList.add('word');
        word.style.color = '#BAABDA';
        word.style.fontFamily = '楷体';
        word.style.fontSize = '20px'
        word_box.classList.add('word-box');
        word_box.style.setProperty("--margin-top",randomNum(-40,20)+'vh');
        word_box.style.setProperty("--margin-left",randomNum(6,35)+'vw');
        word_box.style.setProperty("--animation-duration",randomNum(8,20)+'s');
        word_box.style.setProperty("--animation-delay",randomNum(-20,0)+'s');
        
        word_box.appendChild(word);
        f.appendChild(word_box);


    })
    container.appendChild(f);
}
window.addEventListener('load',init);
let textone = document.querySelector('.textone').querySelector('h1');
      let texttwo = document.querySelector('.texttwo').querySelector('h1');
        let textthree = document.querySelector('.textthree').querySelector('h1');
            setTimeout(function(){
                textone.innerHTML = '你总是抱怨我不够爱你';
                texttwo.innerHTML = '';
                textthree.innerHTML = '';
            },10000)
            setTimeout(function(){
                textone.innerHTML = '今晚';
                texttwo.innerHTML = '请允许我为你点亮整个夜空';
                textthree.innerHTML = '';
            },15000)
            setTimeout(function(){
                textone.innerHTML = '整片星空将为你一人闪烁';
                texttwo.innerHTML = '';
                textthree.innerHTML = '';
            },20000)
            setTimeout(function(){
                textone.innerHTML = '原来你是我最想留住的幸运';
                texttwo.innerHTML = '那为我对抗世界的决定';
                textthree.innerHTML = '那陪我淋的雨';
            },25000)
            setTimeout(function(){
                textone.innerHTML = '一幕幕都是你';
                texttwo.innerHTML = '与你相遇';
                textthree.innerHTML = '好幸运!';
            },28000)
            setTimeout(function(){
                textone.innerHTML = 'To Dear Vic';
                texttwo.innerHTML = '';
                textthree.innerHTML = '';
            },40000)
            setTimeout(function(){
                textone.innerHTML = 'when I think of you';
                texttwo.innerHTML = 'Im reminded of ';
                textthree.innerHTML = 'the beautiful waves of ocean';
            },50000)
            setTimeout(function(){
                textone.innerHTML = 'the distance betwen us';
                texttwo.innerHTML = 'is breaking my spirit';
                textthree.innerHTML = '';
            },60000)
            setTimeout(function(){
                textone.innerHTML = 'and every moment apart';
                texttwo.innerHTML = 'reminds me';
                textthree.innerHTML = 'how deeply I need you';
            },70000)
            setTimeout(function(){
                textone.innerHTML = 'falling in love with you';
                texttwo.innerHTML = 'was the easiest thing Ive ever done';
                textthree.innerHTML = 'as natural as breathing';
            },80000)
            setTimeout(function(){
                textone.innerHTML = 'you are my joy';
                texttwo.innerHTML = 'my comfort';
                textthree.innerHTML = 'my home';
            },90000)
            setTimeout(function(){
                textone.innerHTML = 'from the moment we met';
                texttwo.innerHTML = 'at GAY bar';
                textthree.innerHTML = 'I knew my heart was yours';
            },100000)
            setTimeout(function(){
                textone.innerHTML = 'I loved you the day I met you';
                texttwo.innerHTML = 'I love you today';
                textthree.innerHTML = 'and I will love you the rest of my life';
            },110000)
            setTimeout(function(){
                textone.innerHTML = 'I want to make love with you';
                texttwo.innerHTML = 'Not just once, over and over again';
                textthree.innerHTML = 'Right now, for the rest of my life';
            },120000)
            setTimeout(function(){
                textone.innerHTML = 'because';
                texttwo.innerHTML = '';
                textthree.innerHTML = '';
            },130000)
            setTimeout(function(){
                textone.innerHTML = '';
                texttwo.innerHTML = 'to me, you are perfect';
                textthree.innerHTML = '';
            },160000)
            setTimeout(function(){
                textone.innerHTML = '';
                texttwo.innerHTML = '爱慕未停';
                textthree.innerHTML = '';
            },270000) 
