import { addImage, addStatistics, addTag } from "./helpers.js";
import { addNewsLinkClick } from './helpers.js'

export default {
    id: 'trnds-container',
    configCardNode
}

function configCardNode(node, oneNews) {
    let { id, tag, title, commentsCount, likesCount, img } = oneNews;

    const card = node.children[0]; 

    card.style.display = "flex";
    card.id = id;

    const hotLink = card.querySelector(".hot-link");
    const hotImg = card.querySelector(".hot-img");
    const tagEl = card.querySelector(".tag");
    const titleEl = card.querySelector("h4");
    const statsEl = card.querySelector(".statistic");

    addNewsLinkClick(hotLink, id);
    addNewsLinkClick(titleEl.parentElement, id);

    hotImg.src = img;
    addTag(tagEl, tag);
    titleEl.innerText = title;
    addStatistics(statsEl, likesCount, commentsCount);
}
function addText(node, title) {
    node.children[0].innerText = title
}