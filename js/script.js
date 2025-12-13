//модальное окно
const modalFunc = () => {
  const modal = document.querySelector(`.modal`); //?находим елемент
  const butClic = document.querySelector(`.header__button--basket`); //?навешиваем клик на "header__button--basket"
  const modalOpen = () => {
    modal.classList.add("open");
  };
  const modalClose = () => {
    modal.classList.remove("open");
  };
  butClic.addEventListener(`click`, () => {
    modalOpen();
  });
  modal.addEventListener(`click`, (event) => {
    if (
      event.target.classList.contains(`modal`) ||
      event.target.closest(`.header-modal__icons`)
    ) {
      modalClose();
    }
  });
};
//модальное окно
//рестораны
const restsFunc = () => {
  const container = document.querySelector(`#rest-cards`);

  const restsArray = [
    {
      id: 0,
      titel: `Пицца плюс`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "01.jpg",
    },
    {
      id: 1,
      titel: `Тануки`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "02.jpg",
    },
    {
      id: 2,
      titel: `FoodBand`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "03.jpg",
    },
    {
      id: 3,
      titel: `Жадина-пицца`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "04.jpg",
    },
    {
      id: 4,
      titel: `Точка еды`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "05.jpg",
    },
    {
      id: 5,
      titel: `PizzaBurger`,
      time: 50,
      rating: 4.5,
      price: 900,
      tupe: "Пицца",
      img: "06.jpg",
    },
  ];

  const loading = () => {
    container.innerHTML =
      '<div style="width: 100%; text-align: center; font-weight: 700;font-size: 36px;">Зыгрузка</div>';
  };

  const renderRests = (array) => {
    container.innerHTML = "";
    array.forEach((card) => {
      container.insertAdjacentHTML(
        "beforeend",
        `
							<div class="rests__card card-restr">
							<a href="./goods.html?id=${card.id}" class="card-restr__img-link">
								<img src="img/rests/${card.img}" alt="${card.img}">
							</a>
							<div class="card-restr__body">
								<div class="card-restr__content">
									<h4 class="card-restr__titel">${card.titel}</h4>
									<div class="card-restr__clok">${card.time} ми</div>
								</div>
								<div class="card-restr__rating rating">
									<h5 class="rating__sab-titel">${card.rating}</h5>
									<dav class="rating__text">От ${card.price} ₽ <samp>${card.tupe}</samp></dav>
								</div>
							</div>
						</div>
				`
      );
    });
  };
  if (container) {
    loading();

    setTimeout(() => {
      renderRests(restsArray);
    }, 1000);
  }
};
//рестораны
//ресторан
const restFunc = () => {
  const restCard = document.querySelector(`#rest-card`);

  const restArray = [
    {
      id: 0,
      titel: `Ролл угорь стандарт`,
      text: `Рис, угорь, соус унаги, кунжут, водоросли нори.`,
      butCart: `В корзину`,
      price: 250,
      img: "01.jpg",
    },
    {
      id: 1,
      titel: `Калифорния лосось стандарт`,
      text: `Рис, лосось, авокадо, огурец, майонез, икра масаго, водоросли нори.`,
      butCart: `В корзину`,
      price: 395,
      img: "02.jpg",
    },
    {
      id: 2,
      titel: `Окинава стандарт`,
      text: `Рис, креветка отварная, сыр сливочный, лосось, огурец свежий...`,
      butCart: `В корзину`,
      price: 250,
      img: "03.jpg",
    },
    {
      id: 3,
      titel: `Цезарь маки хl`,
      text: `Рис, куриная грудка копченая, икра масаго, томат, айсберг, соус цезарь...`,
      butCart: `В корзину`,
      price: 250,
      img: "04.jpg",
    },
    {
      id: 4,
      titel: `Ясай маки стандарт 185 г`,
      text: `Рис, помидор свежий, перец болгарский, авокадо, огурец, айсберг`,
      butCart: `В корзину`,
      price: 250,
      img: "05.jpg",
    },
    {
      id: 5,
      titel: `Ролл с креветкой стандарт`,
      text: `Рис, водоросли нори, креветки отварные, сыр сливочный, огурцы`,
      butCart: `В корзину`,
      price: 250,
      img: "06.jpg",
    },
  ];

  const loading = () => {
    restCard.innerHTML =
      '<div style="width: 100%; text-align: center; font-weight: 700;font-size: 36px;">Зыгрузка</div>';
  };
  const renderRest = (array) => {
    restCard.innerHTML = "";
    array.forEach((card) => {
      restCard.insertAdjacentHTML(
        "beforeend",
        `
				<div class="goods__card card-goods">
							<a href="#" class="card-goods__img-link">
								<img src="img/goods/${card.img}" alt="${card.img}">
							</a>
							<div class="card-goods__body">
								<div class="card-goods__content">
									<h4 class="card-goods__titel">${card.titel}</h4>
									<div class="card-goods__text">
										<p>${card.text}</p>
									</div>
								</div>
								<div class="card-goods__action">
									<button class="card-goods__button">${card.butCart}</button>
									<div class="card-goods__price">${card.price} ₽</div>
								</div>
							</div>
						</div>
				`
      );
    });
  };

  if (restCard) {
    loading();

    setTimeout(() => {
      renderRest(restArray);
    }, 1000);
  }
};
//ресторан

modalFunc();
restsFunc();
restFunc();
