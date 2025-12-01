// Three.js ile 3D sahne oluşturma
let scene, camera, renderer;

// Arı nesnesi
let bee;

// Arı izi efekti
let beeTrail = [];
const MAX_TRAIL_LENGTH = 20;

// Arka plan efekti
let backgroundParticles = [];

// Animasyon durumu
let beeAnimation = { wingRotation: 0 };

// Arka plan efekti oluşturma
function createBackgroundParticles() {
    // Sahne zaten oluşturulmuş olmalı
    if (!scene) return;
    
    // 50 tane küçük parçacık oluştur
    for (let i = 0; i < 50; i++) {
        const particleGeometry = new THREE.SphereGeometry(0.05, 16, 16);
        const particleMaterial = new THREE.MeshBasicMaterial({ 
            color: 0xFFD700,
            transparent: true,
            opacity: 0.5
        });
        
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        
        // Rastgele pozisyon
        particle.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 20
        );
        
        // Rastgele hareket yönü
        particle.userData = {
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.01,
                (Math.random() - 0.5) * 0.01,
                (Math.random() - 0.5) * 0.01
            )
        };
        
        scene.add(particle);
        backgroundParticles.push(particle);
    }
}

// Sayfa yüklendiğinde yükleme ekranını gizle
window.addEventListener('load', function() {
    setTimeout(function() {
        document.body.classList.add('loaded');
    }, 2000); // 2 saniye sonra yükleme ekranını gizle
});

// Yukarı çık butonu işlevselliği
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const scrollToTopBtn = document.getElementById("scrollToTopBtn");
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        scrollToTopBtn.style.display = "block";
    } else {
        scrollToTopBtn.style.display = "none";
    }
}

// Butona tıklandığında yukarı çık
document.getElementById("scrollToTopBtn").addEventListener("click", function() {
    document.body.scrollTop = 0; // Safari için
    document.documentElement.scrollTop = 0; // Chrome, Firefox, IE ve Opera için
});

// Tema değiştirme işlevselliği
document.getElementById("themeToggleBtn").addEventListener("click", function() {
    document.body.classList.toggle("dark-theme");
    
    // Buton metnini güncelle
    const themeIcon = this.textContent;
    this.textContent = themeIcon === "🌙" ? "☀️" : "🌙";
    
    // Tema tercihini localStorage'da sakla
    const isDarkTheme = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isDarkTheme ? "dark" : "light");
});

// Sayfa yüklendiğinde kaydedilmiş temayı uygula
window.addEventListener("load", function() {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        document.getElementById("themeToggleBtn").textContent = "☀️";
    }
});

init();
animate();

function init() {
    // Sahneyi oluşturma
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB); // Gökyüzü rengi
    
    // Kamera ayarları
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 5;
    
    // Renderer ayarları
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0); // Şeffaf arka plan
    document.getElementById('scene-container').appendChild(renderer.domElement);
    
    // Işıklandırma
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(1, 1, 1);
    scene.add(directionalLight);
    
    // Arıyı oluşturma
    createBee();
    
    // Çevresel objeler (çiçekler)
    createFlowers();
    
    // Arka plan efekti
    createBackgroundParticles();
    
    // Pencere boyutu değişikliği olayı
    window.addEventListener('resize', onWindowResize, false);
}

// Arı modelini oluşturma
function createBee() {
    // Arı grubu
    bee = new THREE.Group();
    
    // Gövde
    const bodyGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    const bodyMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.scale.set(1, 0.7, 1);
    bee.add(body);
    
    // Karın
    const abdomenGeometry = new THREE.SphereGeometry(0.6, 32, 32);
    const abdomenMaterial = new THREE.MeshPhongMaterial({ color: 0xFFD700 });
    const abdomen = new THREE.Mesh(abdomenGeometry, abdomenMaterial);
    abdomen.position.x = -0.7;
    abdomen.scale.set(1, 1, 1);
    bee.add(abdomen);
    
    // Göğüs
    const thoraxGeometry = new THREE.SphereGeometry(0.4, 32, 32);
    const thoraxMaterial = new THREE.MeshPhongMaterial({ color: 0xFFD700 });
    const thorax = new THREE.Mesh(thoraxGeometry, thoraxMaterial);
    thorax.position.x = 0.3;
    bee.add(thorax);
    
    // Baş
    const headGeometry = new THREE.SphereGeometry(0.3, 32, 32);
    const headMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.x = 0.7;
    bee.add(head);
    
    // Gözler
    const eyeGeometry = new THREE.SphereGeometry(0.1, 32, 32);
    const eyeMaterial = new THREE.MeshPhongMaterial({ color: 0xFFFFFF });
    
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(0.8, 0.2, 0.2);
    bee.add(leftEye);
    
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(0.8, 0.2, -0.2);
    bee.add(rightEye);
    
    // Kanatlar
    const wingGeometry = new THREE.BoxGeometry(1.2, 0.01, 0.5);
    const wingMaterial = new THREE.MeshPhongMaterial({ 
        color: 0xFFFFFF,
        transparent: true,
        opacity: 0.5
    });
    
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
    leftWing.position.set(-0.2, 0.3, 0.3);
    bee.add(leftWing);
    
    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
    rightWing.position.set(-0.2, 0.3, -0.3);
    bee.add(rightWing);
    
    // Şeritler
    const stripeGeometry = new THREE.CylinderGeometry(0.05, 0.05, 1.2, 32);
    const stripeMaterial = new THREE.MeshPhongMaterial({ color: 0x000000 });
    
    for (let i = 0; i < 3; i++) {
        const stripe = new THREE.Mesh(stripeGeometry, stripeMaterial);
        stripe.position.x = -0.7 + i * 0.3;
        stripe.rotation.z = Math.PI / 2;
        bee.add(stripe);
    }
    
    // Pozisyon ayarlama
    bee.position.y = 0;
    scene.add(bee);
}

// Çiçekler oluşturma
function createFlowers() {
    // Çiçek geometrisi
    const flowerGeometry = new THREE.ConeGeometry(0.5, 1, 8);
    const stemGeometry = new THREE.CylinderGeometry(0.05, 0.05, 2);
    
    // Malzemeler
    const flowerMaterial = new THREE.MeshPhongMaterial({ color: 0xFF6347 }); // Kırmızı
    const yellowFlowerMaterial = new THREE.MeshPhongMaterial({ color: 0xFFD700 }); // Sarı
    const stemMaterial = new THREE.MeshPhongMaterial({ color: 0x228B22 }); // Yeşil
    
    // Çeşitli çiçekler oluşturma
    for (let i = 0; i < 15; i++) {
        const flowerGroup = new THREE.Group();
        
        // Rastgele pozisyon
        const x = (Math.random() - 0.5) * 20;
        const z = (Math.random() - 0.5) * 20;
        const y = -2;
        
        // Çiçek türü seçimi
        const material = i % 2 === 0 ? flowerMaterial : yellowFlowerMaterial;
        
        // Çiçek tepesi
        const flower = new THREE.Mesh(flowerGeometry, material);
        flower.position.y = 1;
        flower.rotation.x = Math.PI;
        flowerGroup.add(flower);
        
        // Sap
        const stem = new THREE.Mesh(stemGeometry, stemMaterial);
        stem.position.y = 0;
        flowerGroup.add(stem);
        
        // Pozisyon ayarlama
        flowerGroup.position.set(x, y, z);
        
        // Rastgele döndürme
        flowerGroup.rotation.y = Math.random() * Math.PI * 2;
        
        scene.add(flowerGroup);
    }
}

// Pencere boyutu değişikliği
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Arı izi efekti oluşturma
function createBeeTrail() {
    if (!bee) return;
    
    // Yeni iz noktası oluştur
    const trailPoint = new THREE.Mesh(
        new THREE.SphereGeometry(0.1, 16, 16),
        new THREE.MeshBasicMaterial({ 
            color: 0xFFD700,
            transparent: true,
            opacity: 1
        })
    );
    
    // Arının şu anki pozisyonunu kopyala
    trailPoint.position.copy(bee.position);
    
    // Sahneye ekle
    scene.add(trailPoint);
    
    // İz dizisine ekle
    beeTrail.push(trailPoint);
    
    // Maksimum uzunluğu aşarsa en eskisini kaldır
    if (beeTrail.length > MAX_TRAIL_LENGTH) {
        const oldTrail = beeTrail.shift();
        scene.remove(oldTrail);
    }
    
    // İz noktalarının opaklığını ayarla
    beeTrail.forEach((point, index) => {
        const opacity = index / beeTrail.length;
        point.material.opacity = opacity;
    });
}

// Arka plan efektini güncelle
function updateBackgroundParticles() {
    backgroundParticles.forEach(particle => {
        // Pozisyonu güncelle
        particle.position.add(particle.userData.velocity);
        
        // Ekran sınırlarını kontrol et
        if (particle.position.x > 10 || particle.position.x < -10) {
            particle.userData.velocity.x *= -1;
        }
        if (particle.position.y > 5 || particle.position.y < -5) {
            particle.userData.velocity.y *= -1;
        }
        if (particle.position.z > 10 || particle.position.z < -10) {
            particle.userData.velocity.z *= -1;
        }
        
        // Opaklığı hafifçe değiştir
        particle.material.opacity = 0.3 + Math.sin(Date.now() * 0.001 + particle.position.x) * 0.2;
    });
}

// Animasyon fonksiyonu
function animate() {
    requestAnimationFrame(animate);
    
    // Arı animasyonu
    if (bee) {
        // Süzülme hareketi
        bee.position.y = Math.sin(Date.now() * 0.001) * 0.2;
        bee.position.x = Math.sin(Date.now() * 0.0005) * 3;
        bee.position.z = Math.cos(Date.now() * 0.0007) * 3;
        
        // Dönme hareketi
        bee.rotation.y = Date.now() * 0.001;
        
        // Kanat çırpma animasyonu
        bee.children.forEach(child => {
            if (child.geometry && child.geometry.type === 'BoxGeometry') {
                child.rotation.z = Math.sin(Date.now() * 0.01) * 0.3;
            }
        });
        
        // Arı izi oluştur
        if (Math.floor(Date.now() / 100) % 2 === 0) {
            createBeeTrail();
        }
        
        // Arka plan efektini güncelle
        updateBackgroundParticles();
    }
    
    renderer.render(scene, camera);
}