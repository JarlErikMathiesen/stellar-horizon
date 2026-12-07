export function addHoverEffect(cards) {
    cards.forEach(function(card) {
        card.addEventListener('mouseover', function() {
            cards.forEach(function(otherCard) {
                if (otherCard !== card) {
                    otherCard.classList.add('hover-effect');
                }
            });
        });
        
        card.addEventListener('mouseout', function() {
            cards.forEach(function(otherCard) {
                otherCard.classList.remove('hover-effect');
            });
        });
    });
}

// Blog posts are stored as a static snapshot in /data/posts.json
// (exported from the old WordPress REST API). getBlogPosts() accepts the
// same URLs as before (baseUrl + "?per_page=..&page=.." or baseUrl + "/<id>")
// and returns the same shape of data.
let postsCache;

async function loadPosts() {
    if (!postsCache) {
        const response = await fetch("/data/posts.json");
        if (!response.ok) {
            throw new Error();
        }
        postsCache = await response.json();
    }
    return postsCache;
}

export async function getBlogPosts(url) {
    const posts = await loadPosts();
    const [path, query = ""] = url.split("?");
    const params = new URLSearchParams(query);
    const id = path.slice(baseUrl.length).replace(/^\//, "");

    if (id) {
        const post = posts.find((post) => String(post.id) === id);
        if (!post) {
            throw new Error();
        }
        return post;
    }

    const perPage = Number(params.get("per_page")) || 10;
    const page = Number(params.get("page")) || 1;
    return posts.slice((page - 1) * perPage, page * perPage);
}

export function toggleNavDisplay(hamburger,navDisplay, breakpoint) {
    hamburger.addEventListener("click", function(){
        if (navDisplay.style.display === "block") {
            navDisplay.style.display = "none";
        } else {
            navDisplay.style.display = "block";
        }
    });

    window.addEventListener('resize', function() {
        if (window.innerWidth > breakpoint) {
            navDisplay.style.display = "block";
        } else {
            navDisplay.style.display = "none";
        }
    });
}

export function IfBlogCardHasImage(imagePost){

    if (imagePost._embedded && imagePost._embedded["wp:featuredmedia"] && imagePost._embedded["wp:featuredmedia"][0]) {
            
        let postImage = imagePost._embedded["wp:featuredmedia"][0].link;
        let postImageAltText = imagePost._embedded["wp:featuredmedia"][0].alt_text;

        imageHtml = `
                    <img class="blog-card-image" src="${postImage}" alt="${postImageAltText}"/>
                    `;
    }
    else {
        imageHtml = '';
    }
}


export const baseUrl = "/data/posts";
export const hamburgerMenu = document.querySelector(".hamburger-icon");
export const navDisplay = document.querySelector("nav");
export let imageHtml = '';