let inputHtml = `<!DOCTYPE html>
<html>
    <head></head>
    <body>
        <p>Web de viajes</p>
        <div class="imagen">
            <img src="beach.jpg"/>
        </div>
        <div class="content">
            <p class="title">Vacaciones en la playa</p>
            <p class="desc">para dos personas con pensión completa</p>
            <p class="price">165 euros; por noche/persona </p>
        </div>
        </div>
    </body>
</html>
`;

class Extractor {
    #value;

    constructor(html, pattern) {
        this.#value = this.#extract(html, pattern);
    }
    
    get value() {
        return this.#value;
    }

    #extract(html, pattern) {
        // try {
        //     let capture = pattern.exec(html);
        //     return capture[1];
        // } catch (e) {
        //     return "- not found -";
        // }
        
    }
}

class Product {
    #title;
    #image;

    constructor (title, image) {
        this.#title = title;
        this.#image = image;
    }

    get title() {
        return this.#title;
    }

    get image() {
        return this.#image;
    }
}
try {
    let image = new Extractor(inputHtml, new RegExp(/<img src="(.*)"\/>/));
    let title = new Extractor(inputHtml, new RegExp(/<p class="titles">(.*)<\/p>/));
    let product = new Product(title.value, image.value);
    console.log(product.title.value);
    console.log(product.image.value);
} catch (e) {
    console.log("No se puede obtener la información completa para crear el producto");
}

