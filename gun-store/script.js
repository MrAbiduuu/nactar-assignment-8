// ========================================
// 1. PRODUCT DATA (30 Products)
// ========================================

const products = [
  {
    _id: "1",
    name: "Glock 19 Gen 5 Pistol",
    description:
      "Compact 9mm pistol known for reliability, smooth handling, and easy control.",
    price: 499,
    oldPrice: 599,
    qty: 25,
    category: "Pistol",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1595590424283-b8f17842773f?w=600&auto=format&fit=crop&q=60",
  },
  {
    _id: "2",
    name: "Beretta M9 Handgun",
    description:
      "Classic military-style sidearm with solid build quality and accurate performance.",
    price: 620,
    oldPrice: 700,
    qty: 18,
    category: "Pistol",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/163347/war-desert-guns-gunshow-163347.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "3",
    name: "Desert Eagle .50 AE",
    description:
      "Powerful semi-automatic pistol with iconic design and heavy stopping power.",
    price: 1650,
    oldPrice: 1850,
    qty: 8,
    category: "Pistol",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/53208/pexels-photo-53208.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "4",
    name: "Colt M1911 Classic",
    description:
      "Legendary .45 ACP pistol with timeless design and trusted performance.",
    price: 780,
    oldPrice: 900,
    qty: 14,
    category: "Pistol",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/525542/pexels-photo-525542.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "5",
    name: "AK-47 Assault Rifle",
    description:
      "Durable assault rifle built for tough conditions with proven field reliability.",
    price: 1250,
    oldPrice: 1450,
    qty: 12,
    category: "Rifle",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/864987/pexels-photo-864987.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "6",
    name: "M4A1 Carbine Rifle",
    description:
      "Lightweight tactical carbine with excellent accuracy and modular attachments.",
    price: 1490,
    oldPrice: 1700,
    qty: 10,
    category: "Rifle",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/370664/pexels-photo-370664.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "7",
    name: "AR-15 Tactical Rifle",
    description:
      "Versatile semi-automatic rifle popular for sport shooting and tactical use.",
    price: 1350,
    oldPrice: 1500,
    qty: 16,
    category: "Rifle",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/600694/pexels-photo-600694.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "8",
    name: "SCAR-L Combat Rifle",
    description:
      "Modern combat rifle with balanced recoil, precision, and rugged construction.",
    price: 2100,
    oldPrice: 2350,
    qty: 7,
    category: "Rifle",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/262384/pexels-photo-262384.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "9",
    name: "Remington 870 Shotgun",
    description:
      "Pump-action shotgun trusted for home defense, hunting, and tactical duty.",
    price: 560,
    oldPrice: 650,
    qty: 20,
    category: "Shotgun",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/163443/war-desert-guns-gunshow-163443.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "10",
    name: "Mossberg 500 Pump Shotgun",
    description:
      "Reliable pump shotgun with strong action and versatile field performance.",
    price: 520,
    oldPrice: 600,
    qty: 22,
    category: "Shotgun",
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/889709/pexels-photo-889709.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "11",
    name: "Benelli M4 Tactical Shotgun",
    description:
      "Premium semi-auto tactical shotgun built for speed, power, and durability.",
    price: 1890,
    oldPrice: 2100,
    qty: 6,
    category: "Shotgun",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/163438/war-desert-guns-gunshow-163438.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "12",
    name: "Double Barrel Shotgun",
    description:
      "Classic break-action shotgun with powerful close-range impact and simple use.",
    price: 750,
    oldPrice: 860,
    qty: 11,
    category: "Shotgun",
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/163443/war-desert-guns-gunshow-163443.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "13",
    name: "MP5 Submachine Gun",
    description:
      "Compact SMG offering fast fire rate, control, and close-quarter effectiveness.",
    price: 1750,
    oldPrice: 1950,
    qty: 9,
    category: "SMG",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/78783/submachine-gun-rifle-automatic-weapon-weapon-78783.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "14",
    name: "Uzi Pro SMG",
    description:
      "Iconic compact submachine gun designed for rapid response and mobility.",
    price: 1450,
    oldPrice: 1600,
    qty: 10,
    category: "SMG",
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/78783/submachine-gun-rifle-automatic-weapon-weapon-78783.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "15",
    name: "Kriss Vector SMG",
    description:
      "Advanced SMG with futuristic design and reduced recoil for better control.",
    price: 2200,
    oldPrice: 2450,
    qty: 5,
    category: "SMG",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/236992/pexels-photo-236992.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "16",
    name: "AWM Sniper Rifle",
    description:
      "Long-range precision sniper rifle built for extreme accuracy and power.",
    price: 3200,
    oldPrice: 3600,
    qty: 4,
    category: "Sniper Rifle",
    rating: 5.0,
    image:
      "https://images.pexels.com/photos/864987/pexels-photo-864987.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "17",
    name: "Barrett M82 .50 Cal",
    description:
      "Heavy-duty sniper rifle with immense range and armor-piercing capability.",
    price: 8900,
    oldPrice: 9500,
    qty: 3,
    category: "Sniper Rifle",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/600694/pexels-photo-600694.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "18",
    name: "Dragunov SVD Marksman Rifle",
    description:
      "Semi-automatic marksman rifle designed for accurate mid-to-long range shots.",
    price: 2800,
    oldPrice: 3100,
    qty: 6,
    category: "Sniper Rifle",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/370664/pexels-photo-370664.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "19",
    name: "M24 Bolt Action Sniper",
    description:
      "Military bolt-action sniper rifle known for precision and dependable accuracy.",
    price: 3500,
    oldPrice: 3900,
    qty: 5,
    category: "Sniper Rifle",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/262384/pexels-photo-262384.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "20",
    name: "Frag Grenade MK2",
    description:
      "Standard fragmentation grenade for tactical training and combat simulation loadouts.",
    price: 120,
    oldPrice: 150,
    qty: 60,
    category: "Explosive",
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/163489/war-desert-guns-gunshow-163489.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "21",
    name: "Smoke Grenade Canister",
    description:
      "Tactical smoke grenade for cover, signaling, and battlefield concealment.",
    price: 85,
    oldPrice: 110,
    qty: 75,
    category: "Explosive",
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/73909/nuclear-weapons-test-nuclear-weapon-weapons-test-73909.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "22",
    name: "Flashbang Grenade",
    description:
      "Non-lethal stun grenade used to disorient targets with light and sound.",
    price: 95,
    oldPrice: 130,
    qty: 50,
    category: "Explosive",
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/417070/pexels-photo-417070.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "23",
    name: "Dynamite Stick Pack",
    description:
      "Classic dynamite pack with high explosive power for demolition-style missions.",
    price: 180,
    oldPrice: 220,
    qty: 40,
    category: "Dynamite",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/804416/pexels-photo-804416.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "24",
    name: "TNT Demolition Block",
    description:
      "High-yield TNT block designed for heavy demolition and breach operations.",
    price: 260,
    oldPrice: 320,
    qty: 35,
    category: "Dynamite",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/163489/war-desert-guns-gunshow-163489.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "25",
    name: "Remote C4 Explosive",
    description:
      "Plastic explosive charge with remote detonation capability for tactical use.",
    price: 450,
    oldPrice: 520,
    qty: 28,
    category: "Explosive",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/804416/pexels-photo-804416.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "26",
    name: "RPG-7 Rocket Launcher",
    description:
      "Portable anti-armor rocket launcher with devastating explosive impact.",
    price: 5400,
    oldPrice: 6000,
    qty: 4,
    category: "Heavy Weapon",
    rating: 4.9,
    image:
      "https://images.pexels.com/photos/73833/worm-s-eye-view-us-army-soldiers-73833.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "27",
    name: "M249 Light Machine Gun",
    description:
      "Belt-fed machine gun delivering sustained firepower for support roles.",
    price: 4800,
    oldPrice: 5300,
    qty: 5,
    category: "Heavy Weapon",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/864987/pexels-photo-864987.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "28",
    name: "Combat Tactical Knife",
    description:
      "Sharp and durable tactical knife for survival, utility, and close combat.",
    price: 95,
    oldPrice: 140,
    qty: 45,
    category: "Melee",
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/168804/pexels-photo-168804.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "29",
    name: "9mm Ammo Box (50 Rounds)",
    description:
      "Box of 50 high-quality 9mm rounds for training and range practice.",
    price: 45,
    oldPrice: 60,
    qty: 120,
    category: "Ammo",
    rating: 4.7,
    image:
      "https://images.pexels.com/photos/92373/pexels-photo-92373.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    _id: "30",
    name: "Tactical Grenade Launcher",
    description:
      "Mounted grenade launcher built for area suppression and explosive fire support.",
    price: 3900,
    oldPrice: 4300,
    qty: 3,
    category: "Heavy Weapon",
    rating: 4.8,
    image:
      "https://images.pexels.com/photos/78783/submachine-gun-rifle-automatic-weapon-weapon-78783.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

// ========================================
// 2. HTML ELEMENTS
// ========================================

const productGrid = document.getElementById("productGrid");
const productCount = document.getElementById("productCount");
const statusMessage = document.getElementById("statusMessage");

// ========================================
// 3. DISPLAY PRODUCTS
// ========================================

function displayProducts() {
  // Product Count
  productCount.textContent = "Showing " + products.length + " Products";

  // Clear status message
  statusMessage.innerHTML = "";

  // If no products available
  if (products.length === 0) {
    productGrid.innerHTML = "";
    statusMessage.innerHTML = `
            <div class="bg-[#FBF8F3] border border-sandLight rounded-xl p-8 text-center">
                <h3 class="font-heading text-2xl text-ink mb-2">No products available</h3>
                <p class="text-[#6D5F58]">Please check back later.</p>
            </div>
        `;
    return;
  }

  // Product Cards
  productGrid.innerHTML = products
    .map(function (product) {
      // Calculate Discount
      const discount = product.oldPrice
        ? Math.round(
            ((product.oldPrice - product.price) / product.oldPrice) * 100,
          )
        : 0;

      // Stock status
      let stockText = "In Stock";
      let stockColor = "text-green-700";

      if (product.qty <= 0) {
        stockText = "Out of Stock";
        stockColor = "text-red-700";
      } else if (product.qty < 10) {
        stockText = "Low Stock";
        stockColor = "text-amber-700";
      }

      // Return Product Card
      return `
            <div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 group border border-sandLight">

                <!-- Product Image -->
                <div class="relative overflow-hidden bg-[#EFE7DA]">
                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="w-full h-56 object-cover group-hover:scale-105 transition duration-500"
                    >

                    <!-- Category Badge -->
                    <span class="absolute top-3 left-3 bg-[#F5EFE6]/95 text-coffee text-xs font-bold px-3 py-1 rounded border border-sand">
                        ${product.category}
                    </span>

                    <!-- Discount Badge -->
                    ${
                      discount > 0
                        ? `
                        <span class="absolute top-3 right-3 bg-coffee text-white text-xs font-bold px-3 py-1 rounded">
                            -${discount}%
                        </span>
                    `
                        : ""
                    }
                </div>

                <!-- Product Details -->
                <div class="p-4">

                    <!-- Category -->
                    <p class="text-xs text-coffee font-semibold uppercase tracking-wide mb-2">
                        ${product.category}
                    </p>

                    <!-- Product Name -->
                    <h3 class="text-lg font-semibold text-ink leading-snug mb-2">
                        ${product.name}
                    </h3>

                    <!-- Description -->
                    <p class="text-sm text-[#6D5F58] leading-relaxed line-clamp-2">
                        ${product.description}
                    </p>

                    <!-- Price and Rating -->
                    <div class="flex items-center justify-between gap-3 mt-4">
                        <div class="flex items-center gap-2">
                            <span class="text-xl font-bold text-coffee">$${product.price}</span>
                            ${
                              product.oldPrice
                                ? `
                                <span class="text-sm text-gray-400 line-through">$${product.oldPrice}</span>
                            `
                                : ""
                            }
                        </div>

                        <span class="text-sm font-semibold text-[#6D5F58]">★ ${product.rating}</span>
                    </div>

                    <!-- Stock -->
                    <div class="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-sandLight">
                        <span class="text-sm font-medium ${stockColor}">${stockText}</span>
                        <span class="text-xs text-gray-500">Stock: ${product.qty}</span>
                    </div>

                    <!-- View Details Button -->
                    <button
                        type="button"
                        onclick="viewProduct('${product._id}')"
                        class="w-full mt-4 bg-coffee hover:bg-coffeeDark text-[#FBF7F2] font-semibold py-2.5 rounded-lg transition duration-300">
                        View Details
                    </button>

                </div>
            </div>
        `;
    })
    .join("");
}

// ========================================
// 4. VIEW PRODUCT DETAILS
// ========================================

function viewProduct(productId) {
  const product = products.find(function (item) {
    return item._id === productId;
  });

  if (product) {
    alert(
      "Product: " +
        product.name +
        "\nCategory: " +
        product.category +
        "\nPrice: $" +
        product.price +
        "\nRating: " +
        product.rating +
        "\nStock: " +
        product.qty,
    );
  }
}

// ========================================
// 5. INITIAL DISPLAY
// ========================================

displayProducts();
