// ==================== script.js ====================
const feedEl = document.getElementById('feed');
const postBtn = document.getElementById('postBtn');
const postText = document.getElementById('postText');
const postImage = document.getElementById('postImage');
const friendsList = document.getElementById('friendsList');

const friends = ['Asad','Ebad','Wasif','Asma','Ali'];

function renderFriends(){
  friendsList.innerHTML = '';
  friends.forEach(n => {
    const f = document.createElement('div'); f.className='friend';
    f.innerHTML = `<div style="width:40px;height:40px;border-radius:8px;background:#a1c4fd;display:flex;align-items:center;justify-content:center">${n[0]}</div><div>${n}</div>`;
    friendsList.appendChild(f);
  });
}

function loadPosts(){ return JSON.parse(localStorage.getItem('fc_posts')||'[]') }
function savePosts(posts){ localStorage.setItem('fc_posts', JSON.stringify(posts)) }
function genId(){ return 'id_' + Math.random().toString(36).slice(2,9) }

function makePostElement(post){
  const p = document.createElement('div'); p.className='post';
  p.innerHTML = `
    <div class="avatar">FN</div>
    <div>
      <div style="font-weight:700">Farhan N.</div>
      <div>${post.text}</div>
      ${post.img ? `<img src="${post.img}" style="max-width:100%;margin-top:8px"/>` : ''}
    </div>`;
  return p;
}

function renderFeed(){
  const posts = loadPosts().sort((a,b)=>b.time-a.time);
  feedEl.innerHTML='';
  posts.forEach(post=> feedEl.appendChild(makePostElement(post)));
}

postBtn.addEventListener('click', async ()=>{
  const text = postText.value.trim();
  let img = '';
  if(postImage.files && postImage.files[0]){
    const r = new FileReader();
    img = await new Promise(res=>{ r.onload=()=>res(r.result); r.readAsDataURL(postImage.files[0]); });
  }
  if(!text && !img) return alert('Write something first');

  const posts = loadPosts();
  posts.push({id:genId(), text, img, time:Date.now()});
  savePosts(posts);
  postText.value=''; postImage.value='';
  renderFeed();
});

renderFriends(); renderFeed();