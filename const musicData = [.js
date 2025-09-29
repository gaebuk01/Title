// --- [사용자가 수정할 부분] ---

const musicData = [
    // musicUrl에는 YouTube 영상 ID (예: 'J9_3hls2RNI')만 넣어야 합니다.
    { id: 'song1', x: 600, y: 300, titleUrl: 'https://i.imgur.com/2VnvYnd.png', musicUrl: 'J9_3hls2RNI', popupImageUrl: 'https://i.imgur.com/2VnvYnd.png' },
    { id: 'song2', x: 1100, y: 500, titleUrl: 'https://i.imgur.com/yuoBtHk.png', musicUrl: 'J9_3hls2RNI', popupImageUrl: 'https://i.imgur.com/yuoBtHk.png' },
    { id: 'song3', x: 1060, y: 1700, titleUrl: 'https://i.imgur.com/xdCf04u.png', musicUrl: 'J9_3hls2RNI', popupImageUrl: 'https://i.imgur.com/xdCf04u.png' },
    { id: 'song4', x: 750, y: 1600, titleUrl: 'https://i.imgur.com/XaKkgtV.png', musicUrl: 'J9_3hls2RNI', popupImageUrl: 'https://i.imgur.com/XaKkgtV.png' },
    { id: 'song5', x: 1200, y: 700, titleUrl: 'https://i.imgur.com/RvPiwCy.png', musicUrl: 'J9_3hls2RNI', popupImageUrl: 'https://i.imgur.com/RvPiwCy.png' },
    // **주의: 아래 영상 ID는 테스트용입니다. 실제 YouTube ID로 교체하세요.**
    { id: 'song6', x: 1340, y: 400, titleUrl: 'https://i.imgur.com/Hu82gDg.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/Hu82gDg.png' },
    { id: 'song7', x: 1100, y: 1300, titleUrl: 'https://i.imgur.com/jRmUZq1.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/jRmUZq1.png' },
    { id: 'song8', x: 1150, y: 600, titleUrl: 'https://i.imgur.com/EzEtIUh.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/EzEtIUh.png' },
    { id: 'song9', x: 1000, y: 1500, titleUrl: 'https://i.imgur.com/R8kJ9GF.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/R8kJ9GF.png' },
    { id: 'song10', x: 750, y: 600, titleUrl: 'https://i.imgur.com/XB8QeJg.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/XB8QeJg.png' },
    { id: 'song11', x: 1300, y: 250, titleUrl: 'https://i.imgur.com/TL7hh0N.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/TL7hh0N.png' },
    { id: 'song12', x: 1300, y: 1550, titleUrl: 'https://iimgur.com/P8tDNP9.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/P8tDNP9.png' },
    { id: 'song13', x: 600, y: 1300, titleUrl: 'https://i.imgur.com/TNH59C0.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/TNH59C0.png' },
    { id: 'song14', x: 800, y: 400, titleUrl: 'https://i.imgur.com/7wLGVav.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/7wLGVav.png' },
    { id: 'song15', x: 850, y: 750, titleUrl: 'https://i.imgur.com/xj3CMOn.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/xj3CMOn.png' },
    { id: 'song16', x: 1200, y: 1000, titleUrl: 'https://i.imgur.com/Dp5v06V.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/Dp5v06V.png' },
    { id: 'song17', x: 1100, y: 1700, titleUrl: 'https://i.imgur.com/wxTb7u8.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/wxTb7u8.png' },
    { id: 'song18', x: 750, y: 1350, titleUrl: 'https://i.imgur.com/zfEIwub.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/zfEIwub.png' },
    { id: 'song19', x: 500, y: 600, titleUrl: 'https://i.imgur.com/ascVMCF.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/ascVMCF.png' },
    { id: 'song20', x: 500, y: 1700, titleUrl: 'https://i.imgur.com/bSCC7vh.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/bSCC7vh.png' },
    { id: 'song21', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/kvlaM82.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/kvlaM82.png' },
    { id: 'song22', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/tK1WEDB.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song23', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/LbgKQZU.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song24', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/u4HzxA7.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song25', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/GyWuyUi.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song26', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/necjdZ2.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song27', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/RhyKg6Q.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song28', x: 1250, y: 1250, titleUrl: 'https://i.imgur.com/ObdqFZZ.png', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song29', x: 1250, y: 1250, titleUrl: '', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://i.imgur.com/your-song2-popup.jpg' },
    { id: 'song30', x: 1250, y: 1250, titleUrl: '', musicUrl: 'dQw4w9WgXcQ', popupImageUrl: 'https://iimgur.com/your-song2-popup.jpg' },
];

// --- [수정 완료] ---

let hideTimeout;
let ytPlayer = null;
let currentSongId = null; // 현재 팝업에 떠 있는 노래 ID를 저장

document.addEventListener('DOMContentLoaded', () => {
    const viewport = document.getElementById('viewport');
    const mapContainer = document.getElementById('map-container');
    const titleContainer = document.getElementById('title-container');
    const musicPopup = document.getElementById('music-popup');
    const popupImage = document.getElementById('popup-image');
    const videoPlayerDiv = document.getElementById('video-player');

    // 1. 음악 타이틀 이미지 배치 로직
    musicData.forEach(data => {
        const img = document.createElement('img');
        if (data.titleUrl) {
            img.src = data.titleUrl;
            img.className = 'music-title';
            img.id = data.id;
            img.style.left = `${data.x}px`;
            img.style.top = `${data.y}px`;
            titleContainer.appendChild(img);
        }
    });
    
    // 팝업을 닫고 모든 상태를 초기화하는 함수
    const closePopup = () => {
        musicPopup.classList.add('hidden');
        videoPlayerDiv.innerHTML = ''; // 비디오 플레이어 비우기
        popupImage.style.display = 'block'; // 이미지는 다시 보이게
        if (ytPlayer) {
            ytPlayer.destroy();
            ytPlayer = null;
        }
        currentSongId = null;
    };

    // 3. 타이틀에 마우스 올렸을 때: 이미지만 보여주기
    titleContainer.addEventListener('mouseover', (e) => {
        const target = e.target;
        if (target.classList.contains('music-title')) {
            // 다른 타이틀에 마우스를 올리면 이전 팝업은 닫음
            if (currentSongId && currentSongId !== target.id) {
                closePopup();
            }
            clearTimeout(hideTimeout);

            const songData = musicData.find(song => song.id === target.id);
            if (songData) {
                popupImage.src = songData.popupImageUrl;
                currentSongId = target.id;
                musicPopup.classList.remove('hidden');
            }
        }
    });

    // 4. 타이틀을 클릭했을 때: 소리 켜진 영상 재생
    titleContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('music-title')) {
            e.preventDefault();
            clearTimeout(hideTimeout); // 팝업 닫히지 않게 함

            const songData = musicData.find(song => song.id === e.target.id);

            // 이미 플레이어가 있다면 아무것도 안 함 (중복 클릭 방지)
            if (ytPlayer || !songData) {
                return;
            }

            // 이미지를 숨기고, 그 자리에 비디오 플레이어 생성
            popupImage.style.display = 'none';
            
            ytPlayer = new YT.Player(videoPlayerDiv, {
                height: '180',
                width: '320',
                videoId: songData.musicUrl,
                playerVars: {
                    'autoplay': 1,
                    'controls': 1,
                    'mute': 0, // 소리 켠 상태로 시작
                    'rel': 0,
                    'playsinline': 1
                },
                events: {
                    'onReady': (event) => {
                        event.target.playVideo();
                    }
                }
            });
        }
    });

    // 5. 타이틀에서 마우스가 나갔을 때: 팝업 닫기
    titleContainer.addEventListener('mouseout', (e) => {
        if (e.target.classList.contains('music-title')) {
            hideTimeout = setTimeout(closePopup, 250);
        }
    });
    
    // 6. 팝업창 위에 마우스가 있을 때: 팝업 닫힘 방지
    musicPopup.addEventListener('mouseover', () => {
        clearTimeout(hideTimeout);
    });

    // 7. 팝업창에서 마우스가 나갔을 때: 팝업 닫기
    musicPopup.addEventListener('mouseout', () => {
        hideTimeout = setTimeout(closePopup, 250);
    });

    // --- 이하 코드는 지도/눈금자/드래그 관련으로 변경되지 않았습니다 ---

    // 8. 마우스 트래커 및 팝업 위치 업데이트
    const mouseX = document.getElementById('mouse-tracker-x');
    const mouseY = document.getElementById('mouse-tracker-y');
    const mouseBox = document.getElementById('mouse-tracker-box');
    document.addEventListener('mousemove', (e) => {
        mouseX.style.top = `${e.clientY}px`;
        mouseY.style.left = `${e.clientX}px`;
        mouseBox.style.left = `${e.clientX}px`;
        mouseBox.style.top = `${e.clientY}px`;

        if (!musicPopup.classList.contains('hidden')) {
            const cursorX = e.clientX;
            const cursorY = e.clientY;
            const popupWidth = musicPopup.offsetWidth;
            const popupHeight = musicPopup.offsetHeight;
            let targetX = cursorX + 15;
            let targetY = cursorY + 15;
            if (cursorX + 15 + popupWidth > viewport.offsetWidth) {
                targetX = cursorX - 15 - popupWidth;
            }
            if (cursorY + 15 + popupHeight > viewport.offsetHeight) {
                targetY = cursorY - 15 - popupHeight;
            }
            musicPopup.style.left = `${targetX}px`;
            musicPopup.style.top = `${targetY}px`;
        }
    });

    // 9. 확대/축소 및 이동 기능
    const rulerX = document.getElementById('ruler-x');
    const rulerY = document.getElementById('ruler-y');
    let translateX = 0, translateY = 0, zoomLevel = 1;
    let isDragging = false;
    let startPointerX, startPointerY, startTranslateX, startTranslateY;
    const initialTranslateX = (viewport.offsetWidth - mapContainer.offsetWidth) / 2;
    const initialTranslateY = (viewport.offsetHeight - mapContainer.offsetHeight) / 2;
    translateX = initialTranslateX;
    translateY = initialTranslateY;
    const minZoom = 0.6, maxZoom = 4, zoomStep = 0.07;
    
    function updateTransform() { mapContainer.style.transform = `translate(${translateX}px, ${translateY}px) scale(${zoomLevel})`; generateRulers(); }
    function generateRulers() { rulerX.innerHTML='';rulerY.innerHTML='';const t=viewport.offsetWidth,e=viewport.offsetHeight;let o=100*zoomLevel,n=20*zoomLevel;o<50&&(o=50),o>200&&(o=200);const a=-translateX/zoomLevel,l=a+t/zoomLevel;let s=Math.floor(a/o)*o;s<a&&(s+=o);for(let i=s;i<=l+o;i+=o){const c=(i*zoomLevel)+translateX;if(c>=0&&c<t){const d=document.createElement("div");d.className="ruler-line-x major",d.style.left=`${c}px`,rulerX.appendChild(d);const r=document.createElement("div");r.className="ruler-number-x",r.style.left=`${c}px`,r.textContent=Math.round(i),rulerX.appendChild(r);for(let p=1;p<o/n;p++){const m=i+p*n,u=(m*zoomLevel)+translateX;if(u>=0&&u<t){const g=document.createElement("div");g.className="ruler-line-x minor",g.style.left=`${u}px`,rulerX.appendChild(g)}}}}const H=-translateY/zoomLevel,v=H+e/zoomLevel;let h=Math.floor(H/o)*o;h<H&&(h+=o);for(let f=h;f<=v+o;f+=o){const y=(f*zoomLevel)+translateY;if(y>=0&&y<e){const b=document.createElement("div");b.className="ruler-line-y major",b.style.top=`${y}px`,rulerY.appendChild(b);const E=document.createElement("div");E.className="ruler-number-y",E.style.top=`${y}px`,E.textContent=Math.round(f),rulerY.appendChild(E);for(let k=1;k<o/n;k++){const L=f+k*n,x=(L*zoomLevel)+translateY;if(x>=0&&x<e){const w=document.createElement("div");w.className="ruler-line-y minor",w.style.top=`${x}px`,rulerY.appendChild(w)}}}}}
    viewport.addEventListener('wheel', (e) => { e.preventDefault();const t=zoomLevel,o=Math.sign(e.deltaY);o<0?zoomLevel<maxZoom&&(zoomLevel=Math.min(maxZoom,zoomLevel+zoomStep)):zoomLevel>minZoom&&(zoomLevel=Math.max(minZoom,zoomLevel-zoomStep));const n=mapContainer.getBoundingClientRect(),a=e.clientX-n.left,l=e.clientY-n.top;translateX-=(a/t)*(zoomLevel-t),translateY-=(l/t)*(zoomLevel-t),updateTransform(); });
    document.addEventListener('mousedown', (e) => { if(e.target.classList.contains('music-title')||e.target.closest('#music-popup'))return;if(e.target.closest('#map-container')){isDragging=!0,startPointerX=e.clientX,startPointerY=e.clientY,startTranslateX=translateX,startTranslateY=translateY,viewport.style.cursor='grabbing'} });
    document.addEventListener('mousemove', (e) => { if(!isDragging)return;const t=e.clientX-startPointerX,o=e.clientY-startPointerY;translateX=startTranslateX+t,translateY=startTranslateY+o,updateTransform() });
    document.addEventListener('mouseup', () => { isDragging=!1,viewport.style.cursor='grab' });

    updateTransform();
    viewport.style.cursor = 'grab';
});