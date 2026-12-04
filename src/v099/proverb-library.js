/* Exact excerpts from public-domain English editions, not invented Shakespeare quotations. */
(function(root,factory){const data=factory();if(typeof module==='object'&&module.exports)module.exports=data;else root.sc99Wisdom=data})(typeof window!=='undefined'?window:globalThis,function(){
 const authors={
 aristotle:{name:'Aristotle',dates:'384–322 BCE',context:'Greek philosopher from Stagira. His Nicomachean Ethics examines character, practical judgement, friendship and human flourishing.',portrait:'aristotle',portraitNote:'Modern artistic interpretation inspired by ancient sculptural portraits.',translator:'D. P. Chase',source:'https://www.gutenberg.org/ebooks/8438'},
 confucius:{name:'Confucius',dates:'551–479 BCE (traditional dates)',context:'Chinese teacher whose conversations and teachings were collected by later followers in the Analects. The text explores learning, humane conduct and responsible government.',portrait:'confucius',portraitNote:'Modern artistic interpretation following traditional depictions; no verified contemporary likeness survives.',translator:'James Legge',source:'https://www.gutenberg.org/ebooks/3330'}
 };
 const entries=[
 {id:'a-practice',author:'aristotle',text:'By doing just actions we come to be just.',work:'Nicomachean Ethics II.1 · 1103b',note:'Excerpt from the argument that character grows through repeated actions, as skill grows through practice.'},
 {id:'c-learning',author:'confucius',text:'Learning without thought is labour lost; thought without learning is perilous.',work:'Analects 2.15',note:'Learning and reflection are presented as complementary disciplines.'},
 {id:'a-builders',author:'aristotle',text:'Men come to be builders, for instance, by building.',work:'Nicomachean Ethics II.1 · 1103a–b',note:'An excerpt comparing the acquisition of practical skills with the cultivation of character.'},
 {id:'c-friends',author:'confucius',text:'Is it not delightful to have friends coming from distant quarters?',work:'Analects 1.1.2',note:'Part of the opening passage on learning, friendship and recognition.'},
 {id:'a-friendship',author:'aristotle',text:'No one would choose to live without friends though he should have all the other good things in the world.',work:'Nicomachean Ethics VIII.1 · 1155a',note:'An excerpt introducing friendship as essential to a flourishing life.'},
 {id:'c-action',author:'confucius',text:'He acts before he speaks, and afterwards speaks according to his actions.',work:'Analects 2.13',note:'The reply concerns the conduct of the exemplary person: actions should give substance to words.'},
 {id:'a-spring',author:'aristotle',text:'It is not one swallow or one fine day that makes a spring.',work:'Nicomachean Ethics I.7 · 1098a',note:'An excerpt from a longer comparison: one good day does not establish a flourishing life.'},
 {id:'c-neighbours',author:'confucius',text:'Virtue is not left to stand alone. He who practises it will have neighbors.',work:'Analects 4.25',note:'Legge’s wording links cultivated virtue with companionship and community.'},
 {id:'a-truth',author:'aristotle',text:'Since both are dear to us, we are bound to prefer the truth.',work:'Nicomachean Ethics I.6 · 1096a',note:'Here “both” refers to friendship and truth, as Aristotle begins to question a doctrine held by his friends.'},
 {id:'c-perseverance',author:'confucius',text:'Is it not pleasant to learn with a constant perseverance and application?',work:'Analects 1.1.1',note:'The opening question connects learning with sustained practice.'}
 ];return{authors,entries};
});
