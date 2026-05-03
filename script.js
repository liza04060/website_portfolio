const serviceButtons = document.querySelectorAll('.service-title');

    serviceButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            const serviceItem = button.parentElement;
            serviceItem.classList.toggle('active');
        });
    });


    const galleries = {
        portrait: {
        title: 'Портретная съемка',
    photos: [
        'images/p2.jpg',
        'images/p3.jpg',
        'images/p4.jpg',
        'images/p5.jpg',
        'images/p6.jpg',
        'images/p7.jpg',
        'images/p8.jpg',
        'images/p9.jpg',
        'images/p10.jpg'
    ]
                },

    creative: {
        title: 'Свадебная сьемка',
    photos: [
        'images/w2.jpg',
        'images/w3.jpg',
        'images/w4.jpg',
        'images/w5.jpg',
        'images/w6.jpg',
        'images/w7.jpg',
        'images/w8.jpg',
        'images/w9.jpg',
        'images/w10.jpg'
    ]
                },

    wedding: {
        title: 'Дружеская сьемка',
    photos: [
        'images/d2.jpg',
        'images/d3.jpg',
        'images/d4.jpg',
        'images/d5.jpg',
        'images/d6.jpg',
        'images/d7.jpg',
        'images/d8.jpg',
        'images/d9.jpg',
        'images/d10.jpg'
    ]
                },

    reportage: {
        title: 'Сьемка на улице',
    photos: [
        'images/r2.jpg',
        'images/r3.jpg',
        'images/r4.jpg',
        'images/r5.jpg',
        'images/r6.jpg',
        'images/r7.jpg',
        'images/r8.jpg',
        'images/r9.jpg',
        'images/r10.jpg'
    ]
                }
            };

    function openGallery(galleryName) {
                const gallery = galleries[galleryName];
    const overlay = document.getElementById('galleryOverlay');
    const title = document.getElementById('galleryTitle');
    const track = document.getElementById('photoTrack');

    title.textContent = gallery.title;
    track.innerHTML = '';

    const allPhotos = gallery.photos.concat(gallery.photos);

    allPhotos.forEach(function (photo) {
                    const img = document.createElement('img');
    img.src = photo;
    img.alt = gallery.title;
    track.appendChild(img);
                });

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
            }

    function closeGallery() {
                const overlay = document.getElementById('galleryOverlay');
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
            }