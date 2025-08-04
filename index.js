window.onload = () => {

    const langs = new Map([
        ["en", {
            "lang": "en",
            "names": ["Concentration", "Stickers", "Stars", "Dots", "Map Toon"]
        }],
        ["ru", {
            "lang": "ru",
            "names": ["Концентрация", "Стикеры", "Звезды", "Точки", "Картун"]
        }]
    ]);

    let lang = navigator.language.substring(0, 2);
    let result = langs.get(lang);
    if (lang !== "en")
        for (let v in langs.get("en"))
            result[v] = langs.get(lang)[v] || langs.get("en")[v];

    const LANG = result;

    const APPS = [
        { name: LANG.names[0], icon: "logo-concentration.svg", url: "/congame" },
        { name: LANG.names[1], icon: "logo-notes.svg", url: "/notes" },
        { name: LANG.names[2], icon: "logo-notes.svg", url: "/stars" },
        { name: LANG.names[3], icon: "logo-notes.svg", url: "/dots" },
        { name: LANG.names[4], icon: "logo-notes.svg", url: "/mapart" },
    ];


    let appsContainer = document.querySelector(".apps");
    APPS.map(item => {
        app = document.createElement('div');
        app.className = "app";
        
        i = document.createElement('img');
        i.className = "app-img";
        i.src = item.icon;
        app.appendChild(i);

        p = document.createElement('p');
        p.className = "app-name";
        p.textContent = item.name;
        app.appendChild(p);

        app.addEventListener('click', () => {window.location = item.url; });
        app.addEventListener('touchstart', () => {window.location = item.url; });
        appsContainer.appendChild(app);
    });
}