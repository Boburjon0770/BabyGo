document.addEventListener('DOMContentLoaded', function () {
	// Preloader
	const preloader = document.getElementById('preloader')
	if (preloader) {
		window.addEventListener('load', function () {
			setTimeout(function () {
				preloader.style.opacity = '0'
				preloader.style.visibility = 'hidden'
				setTimeout(function () {
					preloader.remove()
				}, 500)
			}, 1000)
		})
	}

	// Navbar scroll effect
	const navbar = document.querySelector('.navbar')
	if (navbar) {
		window.addEventListener('scroll', function () {
			if (window.scrollY > 50) {
				navbar.classList.add('scrolled')
			} else {
				navbar.classList.remove('scrolled')
			}
		})
	}

	// Initialize AOS Animation
	if (typeof AOS !== 'undefined') {
		AOS.init({
			duration: 800,
			easing: 'ease-in-out',
			once: true,
			offset: 100,
		})
	}

	// Modal elements
	const loginModal = new bootstrap.Modal(document.getElementById('loginModal'))
	const registerModal = new bootstrap.Modal(
		document.getElementById('registerModal')
	)
	const paymentModal = new bootstrap.Modal(
		document.getElementById('paymentModal')
	)

	// Buttons
	const loginBtn = document.getElementById('loginBtn')
	const showRegister = document.getElementById('showRegister')
	const showLogin = document.getElementById('showLogin')
	const detectLocationBtn = document.getElementById('detectLocation')
	const confirmPaymentBtn = document.getElementById('confirmPayment')
	const backToTopBtn = document.getElementById('backToTop')

	// Forms
	const loginForm = document.getElementById('loginForm')
	const registerForm = document.getElementById('registerForm')
	const paymentForm = document.getElementById('paymentForm')
	const paymentSuccess = document.getElementById('paymentSuccess')

	// Other elements
	const locationSelect = document.getElementById('locationSelect')
	const playgroundsContainer = document.getElementById('playgroundsContainer')
	const togglePasswordButtons = document.querySelectorAll('.toggle-password')

	// Sample playground data
	const playgroundsData = {
		toshkent: [
			{
				id: 1,
				name: "Qalqon Bolalar O'yin Markazi",
				address: 'Yunusobod tumani, 5-kvartal',
				image:
					'https://images.unsplash.com/photo-1575425186775-b8de9a427e67?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '1.2 km',
				rating: 4.8,
				openingHours: '09:00 - 21:00',
				features: [
					'Katta maydon',
					"Havaskor qo'riqchilar",
					'Kafeterya',
					'Toza hovuz',
				],
			},
			{
				id: 2,
				name: 'Yosh Yulduzlar Uyingohi',
				address: "Mirzo Ulug'bek tumani, Buyuk Ipak Yo'li ko'chasi",
				image:
					'https://images.unsplash.com/photo-1543722530-d2c3201371e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80',
				distance: '2.5 km',
				rating: 4.5,
				openingHours: '10:00 - 20:00',
				features: [
					'Yopiq maydon',
					'Qumli maydon',
					"Suvli o'yinlar",
					"O'qituvchilar",
				],
			},
			{
				id: 3,
				name: 'Baxtli Bolalar Olami',
				address: "Chilonzor tumani, Qatortol ko'chasi",
				image:
					'https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1472&q=80',
				distance: '3.1 km',
				rating: 4.7,
				openingHours: '08:00 - 22:00',
				features: ['Katta maydon', 'Tramplenlar', 'Qumli maydon', 'Kafeterya'],
			},
			{
				id: 4,
				name: 'Kichkina Dunyo',
				address: "Shayxontohur tumani, Navoiy ko'chasi",
				image:
					'https://images.unsplash.com/photo-1574629810360-7efbbe195018?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1452&q=80',
				distance: '1.8 km',
				rating: 4.6,
				openingHours: '09:30 - 20:30',
				features: [
					'Yopiq maydon',
					'Qumli maydon',
					"O'qituvchilar",
					'Kafeterya',
				],
			},
		],
		samarqand: [
			{
				id: 5,
				name: "Samarqand Bolalar Bog'i",
				address: 'Registon maydoni yonida',
				image:
					'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '0.8 km',
				rating: 4.6,
				openingHours: '09:00 - 20:00',
				features: [
					'Katta maydon',
					"Havaskor qo'riqchilar",
					'Kafeterya',
					'Toza hovuz',
				],
			},
		],
		buxoro: [
			{
				id: 6,
				name: 'Buxoro Bolalar Shaharchasi',
				address: "Eshoni Pir ko'chasi",
				image:
					'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '1.5 km',
				rating: 4.4,
				openingHours: '10:00 - 19:00',
				features: [
					'Yopiq maydon',
					'Qumli maydon',
					"Suvli o'yinlar",
					"O'qituvchilar",
				],
			},
		],
		andijon: [
			{
				id: 7,
				name: "Andijon Bolalar O'yin Parki",
				address: "Navoiy shoh ko'chasi",
				image:
					'https://images.unsplash.com/photo-1567599753820-8b44af70a1e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '2.0 km',
				rating: 4.3,
				openingHours: '09:30 - 20:30',
				features: ['Katta maydon', 'Tramplenlar', 'Qumli maydon', 'Kafeterya'],
			},
		],
		namangan: [
			{
				id: 8,
				name: 'Namangan Bolalar Olami',
				address: "Bogishamol ko'chasi",
				image:
					'https://images.unsplash.com/photo-1583947581924-a6d4a7e75ad9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '1.7 km',
				rating: 4.2,
				openingHours: '10:00 - 19:30',
				features: [
					'Yopiq maydon',
					'Qumli maydon',
					"O'qituvchilar",
					'Kafeterya',
				],
			},
		],
		fargona: [
			{
				id: 9,
				name: "Farg'ona Bolalar Uyingohi",
				address: "Mustaqillik ko'chasi",
				image:
					'https://images.unsplash.com/photo-1567599753820-8b44af70a1e8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80',
				distance: '1.0 km',
				rating: 4.5,
				openingHours: '09:00 - 21:00',
				features: [
					'Katta maydon',
					"Havaskor qo'riqchilar",
					'Kafeterya',
					'Toza hovuz',
				],
			},
		],
	}

	// Event Listeners
	if (loginBtn) loginBtn.addEventListener('click', () => loginModal.show())
	if (showRegister)
		showRegister.addEventListener('click', () => {
			loginModal.hide()
			registerModal.show()
		})
	if (showLogin)
		showLogin.addEventListener('click', () => {
			registerModal.hide()
			loginModal.show()
		})

	if (detectLocationBtn)
		detectLocationBtn.addEventListener('click', detectUserLocation)
	if (confirmPaymentBtn)
		confirmPaymentBtn.addEventListener('click', processPayment)

	// Location select change
	if (locationSelect)
		locationSelect.addEventListener('change', function () {
			loadPlaygrounds(this.value)
		})

	// Toggle password visibility
	if (togglePasswordButtons) {
		togglePasswordButtons.forEach(button => {
			button.addEventListener('click', function () {
				const input = this.parentElement.querySelector('input')
				const icon = this.querySelector('i')

				if (input.type === 'password') {
					input.type = 'text'
					icon.classList.remove('fa-eye')
					icon.classList.add('fa-eye-slash')
				} else {
					input.type = 'password'
					icon.classList.remove('fa-eye-slash')
					icon.classList.add('fa-eye')
				}
			})
		})
	}

	// Back to top button
	if (backToTopBtn) {
		window.addEventListener('scroll', function () {
			if (window.pageYOffset > 300) {
				backToTopBtn.classList.add('active')
			} else {
				backToTopBtn.classList.remove('active')
			}
		})

		backToTopBtn.addEventListener('click', function (e) {
			e.preventDefault()
			window.scrollTo({
				top: 0,
				behavior: 'smooth',
			})
		})
	}

	// Form submissions
	if (loginForm) {
		loginForm.addEventListener('submit', function (e) {
			e.preventDefault()
			const loginText = document.getElementById('loginText')
			const loginSpinner = document.getElementById('loginSpinner')

			loginText.classList.add('d-none')
			loginSpinner.classList.remove('d-none')

			// Simulate API call
			setTimeout(function () {
				loginText.classList.remove('d-none')
				loginSpinner.classList.add('d-none')

				// Show success message
				showToast('Kirish muvaffaqiyatli!', 'success')
				loginModal.hide()
			}, 1500)
		})
	}

	if (registerForm) {
		registerForm.addEventListener('submit', function (e) {
			e.preventDefault()
			const registerText = document.getElementById('registerText')
			const registerSpinner = document.getElementById('registerSpinner')

			registerText.classList.add('d-none')
			registerSpinner.classList.remove('d-none')

			// Simulate API call
			setTimeout(function () {
				registerText.classList.remove('d-none')
				registerSpinner.classList.add('d-none')

				// Show success message
				showToast("Ro'yxatdan o'tish muvaffaqiyatli!", 'success')
				registerModal.hide()
				loginModal.show()
			}, 1500)
		})
	}

	// Card number formatting
	const cardNumberInput = document.getElementById('cardNumber')
	if (cardNumberInput) {
		cardNumberInput.addEventListener('input', function () {
			let value = this.value.replace(/\s+/g, '')
			if (value.length > 0) {
				value = value.match(new RegExp('.{1,4}', 'g')).join(' ')
			}
			this.value = value
		})
	}

	// Expiry date formatting
	const expiryDateInput = document.getElementById('expiryDate')
	if (expiryDateInput) {
		expiryDateInput.addEventListener('input', function () {
			let value = this.value.replace(/\D/g, '')
			if (value.length > 2) {
				value = value.substring(0, 2) + '/' + value.substring(2, 4)
			}
			this.value = value
		})
	}

	// CVV help tooltip
	const cvvHelp = document.getElementById('cvvHelp')
	if (cvvHelp) {
		new bootstrap.Tooltip(cvvHelp, {
			title: 'Kartangiz orqasidagi 3 raqamli kod',
			placement: 'top',
		})
	}

	// Functions
	function selectPlan(planType) {
		let planTitle, planPrice

		switch (planType) {
			case 'haftalik':
				planTitle = 'Haftalik Obuna'
				planPrice = "150,000 so'm"
				break
			case 'oylik':
				planTitle = 'Oylik Obuna'
				planPrice = "500,000 so'm"
				break
			case 'yillik':
				planTitle = 'Yillik Obuna'
				planPrice = "5,000,000 so'm"
				break
			default:
				planTitle = 'Obuna'
				planPrice = ''
		}

		document.getElementById(
			'paymentModalTitle'
		).textContent = `${planTitle} - ${planPrice}`
		paymentModal.show()
	}

	function processPayment() {
		const paymentText = document.getElementById('paymentText')
		const paymentSpinner = document.getElementById('paymentSpinner')

		paymentText.classList.add('d-none')
		paymentSpinner.classList.remove('d-none')

		// Simulate payment processing
		setTimeout(() => {
			paymentForm.style.display = 'none'
			paymentSuccess.style.display = 'block'

			paymentText.classList.remove('d-none')
			paymentSpinner.classList.add('d-none')

			// In a real app, you would send payment details to your server here
			setTimeout(() => {
				paymentModal.hide()
				paymentForm.style.display = 'block'
				paymentSuccess.style.display = 'none'

				// Show success notification
				showToast(
					'Obunangiz muvaffaqiyatli aktivlashtirildi! QR kodingiz "Kirish" bo\'limida ko\'rinadi.',
					'success'
				)
			}, 3000)
		}, 1500)
	}

	function detectUserLocation() {
		detectLocationBtn.disabled = true
		detectLocationBtn.innerHTML =
			'<i class="fas fa-spinner fa-spin me-1"></i> Aniqlanmoqda...'

		// In a real app, you would use the Geolocation API
		setTimeout(() => {
			// For demo purposes, we'll simulate detecting Tashkent
			const city = 'toshkent'
			locationSelect.value = city

			// Show detected location
			showToast(
				`Joylashuvingiz avtomatik aniqlanmoqda... Demo rejimda ${getCityName(
					city
				)} tanlandi.`,
				'info'
			)
			loadPlaygrounds(city)

			detectLocationBtn.disabled = false
			detectLocationBtn.innerHTML =
				'<i class="fas fa-location-arrow me-1"></i> Avtomatik aniqlash'
		}, 2000)
	}

	function getCityName(cityKey) {
		const cities = {
			toshkent: 'Toshkent',
			samarqand: 'Samarqand',
			buxoro: 'Buxoro',
			andijon: 'Andijon',
			namangan: 'Namangan',
			fargona: "Farg'ona",
			qarshi: 'Qarshi',
			jizzax: 'Jizzax',
		}
		return cities[cityKey] || cityKey
	}

	function loadPlaygrounds(location) {
		if (!playgroundsContainer) return

		// Show loading spinner
		playgroundsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Yuklanmoqda...</span>
                </div>
                <p class="mt-3">Uyingohlar yuklanmoqda...</p>
            </div>
        `

		// Simulate API call delay
		setTimeout(() => {
			const playgrounds = playgroundsData[location] || []

			if (playgrounds.length === 0) {
				playgroundsContainer.innerHTML = `
                    <div class="col-12 text-center py-5" data-aos="fade-up">
                        <i class="fas fa-info-circle fa-3x text-muted mb-3"></i>
                        <h4 class="mb-3">Tanlangan joylashuvda uyingohlar topilmadi</h4>
                        <p class="text-muted">Boshqa joylashuvni tanlang yoki keyinroq qayta urinib ko'ring.</p>
                    </div>
                `
				return
			}

			let html = ''
			playgrounds.forEach((playground, index) => {
				const featuresHTML = playground.features
					.map(
						feature =>
							`<li class="list-group-item"><i class="fas fa-check-circle text-success me-2"></i>${feature}</li>`
					)
					.join('')

				html += `
                    <div class="col-lg-6" data-aos="fade-up" data-aos-delay="${
											(index % 2) * 100
										}">
                        <div class="card playground-card h-100 border-0 shadow-sm hover-effect">
                            <div class="row g-0">
                                <div class="col-md-5">
                                    <img src="${
																			playground.image
																		}" class="img-fluid rounded-start h-100" alt="${
					playground.name
				}" style="object-fit: cover; min-height: 250px;">
                                </div>
                                <div class="col-md-7">
                                    <div class="card-body h-100 d-flex flex-column">
                                        <div class="d-flex justify-content-between align-items-start mb-3">
                                            <h5 class="card-title mb-0">${
																							playground.name
																						}</h5>
                                            <span class="badge bg-success ms-2">
                                                ${
																									playground.rating
																								} <i class="fas fa-star"></i>
                                            </span>
                                        </div>
                                        <p class="card-text text-muted mb-3">
                                            <i class="fas fa-map-marker-alt text-danger me-1"></i> ${
																							playground.address
																						}
                                        </p>
                                        <p class="card-text mb-3">
                                            <i class="fas fa-clock text-primary me-1"></i> ${
																							playground.openingHours
																						}
                                        </p>
                                        <p class="card-text mb-4">
                                            <i class="fas fa-location-arrow text-info me-1"></i> ${
																							playground.distance
																						} uzoqlikda
                                        </p>
                                        <ul class="list-group list-group-flush mb-3">
                                            ${featuresHTML}
                                        </ul>
                                        <div class="mt-auto">
                                            <button class="btn btn-outline-primary w-100 mt-3 rounded-pill" onclick="navigateToPlayground(${
																							playground.id
																						})">
                                                <i class="fas fa-directions me-1"></i> Yo'nalish
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `
			})

			playgroundsContainer.innerHTML = html
		}, 1000)
	}

	function showToast(message, type = 'info') {
		const toastContainer = document.createElement('div')
		toastContainer.className = 'position-fixed bottom-0 end-0 p-3'
		toastContainer.style.zIndex = '1100'

		const toast = document.createElement('div')
		toast.className = `toast show align-items-center text-white bg-${type} border-0`
		toast.role = 'alert'
		toast.setAttribute('aria-live', 'assertive')
		toast.setAttribute('aria-atomic', 'true')

		toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        `

		toastContainer.appendChild(toast)
		document.body.appendChild(toastContainer)

		// Auto dismiss after 5 seconds
		setTimeout(() => {
			toast.classList.remove('show')
			setTimeout(() => {
				toastContainer.remove()
			}, 300)
		}, 5000)

		// Manual dismiss
		toast.querySelector('button').addEventListener('click', function () {
			toast.classList.remove('show')
			setTimeout(() => {
				toastContainer.remove()
			}, 300)
		})
	}

	// Make functions available globally
	window.selectPlan = selectPlan
	window.navigateToPlayground = function (id) {
		// In a real app, you would open maps with the playground's coordinates
		const playground = Object.values(playgroundsData)
			.flat()
			.find(p => p.id === id)
		if (playground) {
			showToast(
				`Navigatsiya "${playground.name}" uyingohiga yo'naltirilmoqda...\nManzil: ${playground.address}`,
				'info'
			)
		} else {
			showToast('Uyingoh topilmadi', 'danger')
		}
	}

	// Initialize by loading Tashkent playgrounds
	loadPlaygrounds('toshkent')
})




// Profile Page Functionality
function showProfilePage() {
    document.getElementById('profile').style.display = 'block';
    // Hide other main sections
    document.querySelectorAll('section:not(#profile)').forEach(section => {
        section.style.display = 'none';
    });
    // Update navbar active state
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    // Add profile link to navbar
    const profileLink = document.createElement('li');
    profileLink.className = 'nav-item';
    profileLink.innerHTML = '<a class="nav-link active" href="#profile">Profil</a>';
    document.querySelector('.navbar-nav').appendChild(profileLink);
    // Change login button to profile button
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.innerHTML = '<i class="fas fa-user me-1"></i> Profil';
        loginBtn.id = 'profileBtn';
        loginBtn.removeEventListener('click', () => loginModal.show());
        loginBtn.addEventListener('click', showProfilePage);
    }
    // Scroll to top
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// After successful login, call this function
function handleSuccessfulLogin() {
    showProfilePage();
    loginModal.hide();
    showToast('Kirish muvaffaqiyatli!', 'success');
}

// Update login form submission
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const loginText = document.getElementById('loginText');
        const loginSpinner = document.getElementById('loginSpinner');

        loginText.classList.add('d-none');
        loginSpinner.classList.remove('d-none');

        // Simulate API call
        setTimeout(function() {
            loginText.classList.remove('d-none');
            loginSpinner.classList.add('d-none');
            handleSuccessfulLogin();
        }, 1500);
    });
}

// Add QR Code Modal functionality
function showQRCode(childName, childId) {
    const qrModal = new bootstrap.Modal(document.createElement('div'));
    
    qrModal._element.innerHTML = `
        <div class="modal-dialog modal-dialog-centered qr-code-modal">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">${childName} uchun QR kod</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body text-center">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=BabyGo-Child-${childId}" 
                         class="qr-code-img mb-3" alt="QR Code">
                    <p class="text-muted">Uyingohga kirish uchun ushbu QR kodni skanerlang</p>
                    <button class="btn btn-outline-primary">
                        <i class="fas fa-download me-1"></i> Yuklab olish
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(qrModal._element);
    qrModal.show();
    
    // Clean up after modal is closed
    qrModal._element.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(qrModal._element);
    });
}

// Add event listeners for QR code buttons
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-outline-primary') && e.target.closest('.btn-outline-primary').querySelector('.fa-qrcode')) {
        const childItem = e.target.closest('.list-group-item');
        const childName = childItem.querySelector('h6').textContent;
        const childId = childItem.dataset.childId || '123'; // In a real app, use actual child ID
        showQRCode(childName, childId);
    }
});

// Add child form functionality
function showAddChildForm() {
    const childModal = new bootstrap.Modal(document.createElement('div'));
    
    childModal._element.innerHTML = `
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Bola qo'shish</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="addChildForm">
                        <div class="text-center mb-4">
                            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80" 
                                 class="child-form-image-preview mb-2" id="childImagePreview">
                            <input type="file" class="d-none" id="childImageInput" accept="image/*">
                            <button type="button" class="btn btn-sm btn-outline-secondary" onclick="document.getElementById('childImageInput').click()">
                                <i class="fas fa-camera me-1"></i> Rasm yuklash
                            </button>
                        </div>
                        <div class="mb-3">
                            <label for="childName" class="form-label">Ism</label>
                            <input type="text" class="form-control" id="childName" required>
                        </div>
                        <div class="mb-3">
                            <label for="childAge" class="form-label">Yosh</label>
                            <input type="number" class="form-control" id="childAge" min="1" max="12" required>
                        </div>
                        <div class="mb-3">
                            <label for="childGender" class="form-label">Jinsi</label>
                            <select class="form-select" id="childGender" required>
                                <option value="" selected disabled>Tanlang</option>
                                <option value="male">O'g'il bola</option>
                                <option value="female">Qiz bola</option>
                            </select>
                        </div>
                        <div class="d-grid">
                            <button type="submit" class="btn btn-primary py-3 rounded-pill">
                                <span id="addChildText">Saqlash</span>
                                <span id="addChildSpinner" class="spinner-border spinner-border-sm d-none" role="status"></span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(childModal._element);
    childModal.show();
    
    // Handle image upload preview
    const imageInput = childModal._element.querySelector('#childImageInput');
    if (imageInput) {
        imageInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    childModal._element.querySelector('#childImagePreview').src = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    // Handle form submission
    const form = childModal._element.querySelector('#addChildForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const addChildText = childModal._element.querySelector('#addChildText');
            const addChildSpinner = childModal._element.querySelector('#addChildSpinner');
            
            addChildText.classList.add('d-none');
            addChildSpinner.classList.remove('d-none');
            
            // Simulate API call
            setTimeout(function() {
                addChildText.classList.remove('d-none');
                addChildSpinner.classList.add('d-none');
                
                // Show success message
                showToast('Bola muvaffaqiyatli qo\'shildi!', 'success');
                childModal.hide();
                
                // In a real app, you would update the children list here
            }, 1500);
        });
    }
    
    // Clean up after modal is closed
    childModal._element.addEventListener('hidden.bs.modal', function() {
        document.body.removeChild(childModal._element);
    });
}

// Add event listener for "Add Child" button
document.addEventListener('click', function(e) {
    if (e.target.closest('.btn-outline-primary') && e.target.closest('.btn-outline-primary').textContent.includes('Bola qo\'shish')) {
        showAddChildForm();
    }
});