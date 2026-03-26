const lekerSzallitas = () => {
    return new Promise((szallitas, visszautasitas) => {
        setTimeout(()=> {
            const ran = Math.random();
            console.log(ran);
            if (ran > 0.5) {
                szallitas("-Siker-");
            }
            visszautasitas("-Hiba-");
        }, 10000);
    });
};

lekerSzallitas().then((res) => {
    console.log('Szállítás történik', res);
});

lekerSzallitas().catch((err) => {
    console.log('Hiba! Sikertelen szállítás!', err);
});
