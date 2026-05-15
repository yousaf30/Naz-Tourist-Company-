// Tourist Places Data
const places = [
    {
        id: 1,
        name: "Pir Lasura National Park",
        image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&q=80&w=800",
        description: "Established to protect the region's diverse wildlife, Pir Lasura National Park is a haven for nature lovers. It offers lush subtropical pine forests, breathtaking ridge walks, and panoramic views of the Pir Panjal Range.<br><br>The park spans over a large area of protected land and serves as a natural sanctuary for many rare species of birds, leopards, and monkeys. The terrain is mountainous and covered with dense vegetation, making it an excellent spot for adventurous hikers and nature photographers.<br><br>Visiting Pir Lasura provides a deep connection with the untamed beauty of Azad Kashmir. The tranquil environment, far from the hustle and bustle of city life, ensures a peaceful retreat."
    },
    {
        id: 2,
        name: "Tatta Pani Hot Springs",
        image: "https://images.unsplash.com/photo-1542300058-849d3b08aa0f?auto=format&fit=crop&q=80&w=800",
        description: "Tatta Pani is world-famous for its natural sulfur hot springs emerging from the rocky banks of the Poonch River. These springs are believed to have therapeutic properties, making it a popular destination for tourists seeking natural remedies.<br><br>The contrast of the boiling hot water emerging right next to the freezing cold river water is a true natural marvel. Visitors often come here to bathe in the warm sulfur waters, which are said to cure various skin diseases and joint pains.<br><br>Apart from the hot springs, the surrounding landscape offers dramatic cliffs and a picturesque hanging bridge that crosses the roaring river, providing a thrilling experience for sightseers."
    },
    {
        id: 3,
        name: "Gulpur Waterfall",
        image: "./images/gulpur.png",
        description: "Located in the serene village of Gulpur, this magnificent cascading waterfall is a spectacular natural wonder. Surrounded by lush green mountains and dense forestry, the crystal-clear waters fall into a calm, deep pool.<br><br>The waterfall is especially breathtaking during the summer and monsoon seasons when the water flow is at its peak. It serves as a perfect picnic spot for families and groups of friends looking to escape the heat and enjoy a refreshing swim in the turquoise waters.<br><br>The journey to Gulpur itself is scenic, featuring winding roads that offer stunning views of the valley. Local vendors often set up small stalls nearby, offering traditional Kashmiri tea and snacks to visitors."
    },
    {
        id: 4,
        name: "Kotli River View Points",
        image: "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?auto=format&fit=crop&q=80&w=800",
        description: "The Poonch River winds gracefully through the Kotli district, offering stunning panoramic viewpoints along its banks. These spots are highly favored for evening walks, photography, and experiencing the tranquil sounds of flowing water.<br><br>One of the most remarkable features of the river is how it changes colors with the seasons, ranging from muddy brown during the monsoons to a vibrant emerald green during the winter. The banks are dotted with smooth pebbles and small sandy patches.<br><br>Tourists often rent small boats or simply sit by the banks to enjoy the cool breeze. The sunsets viewed from these points are incredibly majestic, painting the sky in hues of orange and purple against the dark silhouettes of the mountains."
    },
    {
        id: 5,
        name: "Sarsawa Valleys",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
        description: "Sarsawa is known for its serene valleys, terraced agricultural fields, and deep-rooted traditional Kashmiri culture. The landscape is a vibrant green canvas that changes beautifully with the seasons.<br><br>This area represents the authentic rural lifestyle of Kashmir, where locals engage in step-farming, growing wheat, corn, and fresh vegetables. The air here is exceptionally clean, and the hospitality of the local residents adds a warm touch to any visit.<br><br>Sarsawa is an ideal destination for those who want to experience agritourism, enjoy organic local food, and take long, peaceful walks through unending green meadows and apple orchards."
    },
    {
        id: 6,
        name: "Teenda Rest House",
        image: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&q=80&w=800",
        description: "Perched atop a high hill, Teenda Rest House offers unparalleled 360-degree views of Kotli city and the surrounding undulating mountains. Accessible via a scenic drive, it is an ideal spot to witness mesmerizing sunsets.<br><br>Originally built as a government rest house, the location has become a major tourist attraction due to its high altitude and cool, breezy weather, even during the peak of summer. The night view from Teenda is spectacular, with the city lights of Kotli twinkling below like stars.<br><br>There is a well-maintained park around the rest house where families can sit, relax, and enjoy a barbecue. It is highly recommended to visit Teenda during the late afternoon to experience the transition from day to night."
    },
    {
        id: 7,
        name: "Khui Ratta Valley",
        image: "./images/khuiratta.png",
        description: "Khui Ratta, often referred to as the 'Valley of Springs', is renowned for its lush green fields, abundant natural water sources, and the historical shrine of Mai Toti Sahiba.<br><br>The area is incredibly fertile, crisscrossed by numerous small streams that originate from natural springs in the mountains. This abundance of water keeps the valley lush and green throughout the year. The shrine attracts thousands of pilgrims annually, adding a deep spiritual significance to the valley's natural beauty.<br><br>Exploring Khui Ratta gives visitors a blend of historical exploration and nature walking. The local bazaars are vibrant and offer a glimpse into the traditional crafts and culture of the region."
    },
    {
        id: 8,
        name: "Nergol Waterfall",
        image: "./images/nergol.png",
        description: "A true hidden gem tucked away in the rocks, Nergol Waterfall offers a pristine and untouched natural environment. The water cascades down rocky formations into a clear, tranquil pool.<br><br>Because it is less commercialized than other spots, Nergol retains a raw, wild beauty. Reaching the waterfall requires a short but exciting trek through dense forest trails, making it a favorite spot for young adventurers and hikers.<br><br>The surrounding dark grey rocks and vibrant green foliage create a cinematic atmosphere. The water is refreshingly cold and incredibly clean, originating directly from the high-altitude mountain springs of Azad Kashmir."
    },
    {
        id: 9,
        name: "Thoob Valley",
        image: "./images/thoob.png",
        description: "A picturesque and highly fertile valley famous for its step-farming and pleasant year-round weather. The vibrant landscapes, coupled with the welcoming local culture, make Thoob Valley a magnificent display of Azad Kashmir.<br><br>The valley is carved deep into the mountains, protecting it from harsh weather and allowing a unique microclimate where various fruits and crops thrive. The traditional stone and mud houses dot the landscape, offering a glimpse into centuries-old architectural styles.<br><br>Thoob is relatively untouched by heavy tourism, meaning visitors can enjoy a quiet, authentic experience. It is highly recommended for landscape photographers and those looking to disconnect from the modern world."
    },
    {
        id: 10,
        name: "Sarda View Point",
        image: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=800",
        description: "Sarda provides a mesmerizing, bird's-eye view of the entire Kotli district and the meandering rivers below. At this high altitude, visitors can literally feel above the clouds.<br><br>The viewpoint is located at one of the highest accessible peaks in the area. On a clear day, the visibility stretches for miles, allowing you to see the complex network of valleys and rivers that make up the topography of Azad Kashmir.<br><br>It is a popular spot for camping and stargazing. The lack of light pollution at Sarda makes the night sky incredibly clear, offering spectacular views of the Milky Way. Visitors are advised to bring warm clothing as temperatures can drop significantly."
    }
];

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const placesGrid = document.getElementById('placesGrid');
const searchInput = document.getElementById('searchInput');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
        navbar.classList.remove('bg-transparent', 'py-4');
        navbar.classList.add('py-0');
    } else {
        navbar.classList.remove('nav-scrolled');
        navbar.classList.add('bg-transparent', 'py-4');
        navbar.classList.remove('py-0');
    }
});

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Render Places
function renderPlaces(placesToRender) {
    if (!placesGrid) return;
    placesGrid.innerHTML = '';
    
    if (placesToRender.length === 0) {
        placesGrid.innerHTML = '<div class="col-span-full text-center text-slate-500 py-10">No places found matching your search.</div>';
        return;
    }

    placesToRender.forEach(place => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 border border-slate-100 group cursor-pointer flex flex-col';
        card.onclick = () => openModal(place);
        
        card.innerHTML = `
            <div class="relative h-64 overflow-hidden flex-shrink-0">
                <img src="${place.image}" alt="${place.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                <h3 class="absolute bottom-4 left-4 text-xl font-bold text-white flex items-center gap-2 pointer-events-none">
                    ${place.name}
                </h3>
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between">
                <p class="text-slate-600 mb-4 line-clamp-3">${place.description}</p>
                <div class="text-emerald-500 font-semibold flex items-center gap-1 transition-colors mt-auto">
                    View Details <i data-lucide="eye" class="w-4 h-4"></i>
                </div>
            </div>
        `;
        placesGrid.appendChild(card);
    });
    lucide.createIcons();
}

// Modal Functionality
function openModal(place) {
    const modal = document.getElementById('placeModal');
    if (!modal) return;
    
    document.getElementById('modalImage').src = place.image;
    document.getElementById('modalTitle').innerText = place.name;
    document.getElementById('modalDescription').innerHTML = place.description;
    
    modal.classList.remove('hidden');
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('placeModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// Initial Render
if (placesGrid) {
    renderPlaces(places);
}

// Search Functionality
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredPlaces = places.filter(place => 
            place.name.toLowerCase().includes(searchTerm) || 
            place.description.toLowerCase().includes(searchTerm)
        );
        renderPlaces(filteredPlaces);
    });
}

// Form Submissions (Using LocalStorage for Serverless execution)
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const messageDiv = document.getElementById('registerMessage');

    try {
        messageDiv.className = 'block text-sm text-center mt-4 rounded-lg p-3 bg-emerald-500/20 text-emerald-300';
        messageDiv.innerText = 'Submitting registration...';
        
        // Simulate network delay
        await new Promise(r => setTimeout(r, 800));

        // Save to LocalStorage
        data.createdAt = new Date().toISOString();
        const existingTourists = JSON.parse(localStorage.getItem('tourists') || '[]');
        existingTourists.push(data);
        localStorage.setItem('tourists', JSON.stringify(existingTourists));

        // Send Email via EmailJS
        try {
            await emailjs.send('service_vqhqb9d', 'template_spohrhr', {
                to_email: 'yousafnaz556@gmail.com',
                from_name: data.fullName,
                reply_to: data.email,
                phone: data.phone,
                country: data.country,
                visit_date: data.visitDate,
                visitors: data.visitorsCount,
                message: `New Registration! Name: ${data.fullName}, Email: ${data.email}, Phone: ${data.phone}, Country: ${data.country}, Visit Date: ${data.visitDate}, Visitors: ${data.visitorsCount}`
            });
        } catch (emailErr) {
            console.warn('EmailJS not configured yet:', emailErr);
        }

        messageDiv.innerText = 'Registration successful! We will contact you soon.';
        form.reset();
    } catch (error) {
        messageDiv.className = 'block text-sm text-center mt-4 rounded-lg p-3 bg-red-500/20 text-red-300';
        messageDiv.innerText = 'Error processing registration.';
        console.error(error);
    }
    });
}

const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const messageDiv = document.getElementById('contactMessage');

    try {
        messageDiv.className = 'block text-sm text-center mt-4 rounded-lg p-3 bg-blue-500/20 text-blue-300';
        messageDiv.innerText = 'Sending message...';

        // Simulate network delay
        await new Promise(r => setTimeout(r, 800));

        // Save to LocalStorage
        data.createdAt = new Date().toISOString();
        const existingContacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        existingContacts.push(data);
        localStorage.setItem('contacts', JSON.stringify(existingContacts));

        // Send Email via EmailJS
        try {
            await emailjs.send('service_vqhqb9d', 'template_spohrhr', {
                to_email: 'yousafnaz556@gmail.com',
                from_name: data.fullName,
                reply_to: data.email,
                message: data.message
            });
        } catch (emailErr) {
            console.warn('EmailJS not configured yet:', emailErr);
        }

        messageDiv.innerText = 'Message sent successfully!';
        form.reset();
    } catch (error) {
        messageDiv.className = 'block text-sm text-center mt-4 rounded-lg p-3 bg-red-500/20 text-red-300';
        messageDiv.innerText = 'Error processing message.';
        console.error(error);
    }
    });
}
