let chocs = [
  {
    chocName: "Plain Milk",
    description: "Smooth milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "assets/plain_milk.jpg",
  },
  {
    chocName: "Plain Dark",
    description: "Dark chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "assets/plain_dark.jpg",
  },
  {
    chocName: "Bailey's Cup",
    description: "Dark chocolate with Bailey's Cream Filling",
    calories: 100,
    ingredients: "Cocoa butter, Milk, Cream, baileys",
    img: "assets/baileys_cup.jpg",
  },
  {
    chocName: "Cappuccino Cup",
    description: "Dark chocolatewith Cappuccino style cream filling",
    calories: 120,
    ingredients: "Cocoa butter, Milk, Cream, Cappuccino fondant",
    img: "assets/cappuccino_cup.jpg",
  },
  {
    chocName: "Nutter Butter",
    description: "Dark chocolate with peanut butter",
    calories: 190,
    ingredients: "Cocoa butter, Milk, Cream, peanut butter",
    img: "assets/nutter_butter.jpg",
  },
  {
    chocName: "Orange Fondant",
    description: "Dark chocolate folded with orange fondant",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, orange peel, orange fondant",
    img: "assets/orange_fondant.jpg",
  },
  {
    chocName: "Pistachio Cup",
    description: "Dark chocolate with nuggets of pistachio",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, chunks of pistachio nut",
    img: "assets/pistachio_diamond.jpg",
  },
  {
    chocName: "Rum Barrel",
    description: "Dark chocolate with a decadent rum filling",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, rum paste and rum flavourings",
    img: "assets/rum_barrel.jpg",
  },
  {
    chocName: "Toffee Crunch",
    description: "Dark chocolate with brittle toffee candy",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream, toffee",
    img: "assets/toffee_crunch.jpg",
  },
  {
    chocName: "Plain Supreme",
    description: "Dark chocolate with slivers of milk chocolate",
    calories: 90,
    ingredients: "Cocoa butter, Milk, Cream",
    img: "assets/plain_hybrid.jpg",
  },
];

const setUp = () => {
    chocs.forEach((chocolate, index) => {
        const card = `
        <div class="col-md-4 col-lg-3">
            <div class="card h-100 shadow-sm">
                <img src="${chocolate.img}" class="card-img-top" style="height:150px;object-fit:cover;border-radius:15px 15px 0 0;">
                <div class="card-body">
                    <h5 class="card-title">${chocolate.chocName}</h5>
                    <p class="text-muted">${chocolate.description}</p>
                    
                    <!--Accordion-->
                    <div class="accordion" id="accordion${index}">
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#collapse${index}">
                                    Details
                                </button>
                            </h2>
                            
                            <div id="collapse${index}" class="accordion-collapse collapse">
                                <div class="accordion-body">
                                    <p><strong>Calories:</strong> ${chocolate.calories}</p>
                                    <p><strong>Ingredients:</strong> ${chocolate.ingredients}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
        `;

        $(".wrapper").append(card);
    });
};

const freeSample = () => {
    let randomCode = Math.floor(Math.random() * 50) + 1;

    $("#sampleCode").text(randomCode);

    let modal = new bootstrap.Modal(document.getElementById('sampleModal'));
    modal.show();
};

const showCal = () => {
    $(".accordion-collapse").collapse('show');
};

$(document).ready(setUp);