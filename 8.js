class WateringCan {
  water(plant) {
    console.log('Ещё цветочек');
    plant.bloom();
  }
}

class Plant {

  bloom() {
    console.log('🌼');
  }
}

const can = new WateringCan();

const garden = [
  new Plant(),
  new Plant(),
  new Plant(),
  new Plant(),
  new Plant()
];

for (const flower of garden) {
  can.water(flower);
}
