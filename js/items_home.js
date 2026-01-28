fetch('products.json')
.then(response => response.json())
.then(data => {
const cart = JSON.parse(localStorage.getItem('cart')) || []
    const swiper_items_sale = document.getElementById("swiper_items_sale")
    const swiper_items_electronic = document.getElementById("swiper_items_electronic")
    const swiper_items_appliance = document.getElementById("swiper_items_application")
    const swiper_mobiles=document.getElementById("swiper_mobiles")

    data.forEach(product => {
       if(product.old_price){
        const isInCart = cart.some(cartItem => cartItem.id === product.id)
        const percent_disc = Math.floor((product.old_price - product.price) / product.old_price *100)
        swiper_items_sale.innerHTML += `
        <div class="swiper-slide product">
             <span class="sale_pesent">${percent_disc}%</span>
             <div class="img_product">
                <a href="#"><img src="${product.img}" alt=""></a>
             </div>
             <div class="stars">
               <i class="fa-solid fa-star"></i> 
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
             </div>
             <p class="name-product"><a href="#">${product.name}</a></p>
             <div class="price">
                <p><span>$${product.price}</span></p>
                <p class="old_price">$${product.old_price}</p>
             </div>
            <div class="icons">      
            <span class="btn_add_cart ${isInCart ? 'active' : ''} " data-id="${product.id}">
              <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'} 
                </span>
                <span class="icon_product"><i class="fa-regular fa-heart"></i>

                </span>
            </div>

           </div>
        `
       }
       })

    data.forEach(product => {
      if(product.catetory == "electronics"){
       const isInCart = cart.some(cartItem => cartItem.id === product.id)
        const old_price_Pargrahp = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : ""

        swiper_items_electronic.innerHTML += `
        <div class="swiper-slide product">
             <div class="img_product">
                <a href="#"><img src="${product.img}" alt=""></a>
             </div>
             <div class="stars">
               <i class="fa-solid fa-star"></i> 
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
             </div>
             <p class="name-product"><a href="#">${product.name}</a></p>
             <div class="price">
                <p><span>$${product.price}</span></p>
                ${old_price_Pargrahp}
             </div>
            <div class="icons">
                <span class="btn_add_cart ${isInCart ? 'active' : ''} " data-id="${product.id}">
                    <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'} 
                </span>
                <span class="icon_product"><i class="fa-regular fa-heart"></i>
                </span>
            </div>

           </div>
        `
       }  
    })

    data.forEach(product => {

      if(product.catetory == "appliances"){
        const isInCart = cart.some(cartItem => cartItem.id === product.id)

        swiper_items_application.innerHTML += `
        <div class="swiper-slide product">
             <div class="img_product">
                <a href="#"><img src="${product.img}" alt=""></a>
             </div>
             <div class="stars">
               <i class="fa-solid fa-star"></i> 
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
             </div>
             <p class="name-product"><a href="#">${product.name}</a></p>
             <div class="price">
                <p><span>$${product.price}</span></p>
             </div>
            <div class="icons">
                <span class="btn_add_cart ${isInCart ? 'active' : ''} " data-id="${product.id}">
                    <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'} 
                </span>
                <span class="icon_product"><i class="fa-regular fa-heart"></i>
                </span>
            </div>

           </div>
        `
       }  
    })

    data.forEach(product => {
        if(product.catetory == "mobiles"){
            const isInCart = cart.some(cartItem => cartItem.id === product.id)

        swiper_mobiles.innerHTML += `
        <div class="swiper-slide product">
             <div class="img_product">
                <a href="#"><img src="${product.img}" alt=""></a>
             </div>
             <div class="stars">
               <i class="fa-solid fa-star"></i> 
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
               <i class="fa-solid fa-star"></i>
             </div>
             <p class="name-product"><a href="#">${product.name}</a></p>
             <div class="price">
                <p><span>$${product.price}</span></p>
             </div>
            <div class="icons">
                <span class="btn_add_cart ${isInCart ? 'active' : ''} " data-id="${product.id}">
                    <i class="fa-solid fa-cart-shopping"></i> ${isInCart ? 'Item in cart' : 'add to cart'} 
                </span>
                <span class="icon_product"><i class="fa-regular fa-heart"></i>
                </span>
            </div>

           </div>
        `
       }  
    })
})
