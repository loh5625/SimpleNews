import { TAG_COLORS, TAG_NAMES } from './options.js'
import outNews from './news.js'

export function makeFriendlyNumbers(num) {
    if (num >= 1000000) {
        return intlFormat(num / 1000000) + ' млн'
    }
    if (num >= 1000) {
        return intlFormat(num / 1000) + ' тыс'
    }
    return intlFormat(num)

    function intlFormat(num) {
        return new Intl.NumberFormat().format(Math.round(num * 10) / 10)
    }
}

export function addImage(node, src) {
    const imgEl = node.tagName === 'IMG' ? node : node.querySelector('img');
    if (imgEl) {
        imgEl.src = src;
    } else {
        console.warn('Image element not found in node:', node);
    }
}

export function addTag(node, tag) {
    node.className = `tag ${TAG_COLORS[tag]}`
    node.innerHTML = TAG_NAMES[tag]
}

export function addStatistics(node, likesCount, commentsCount) {
    node.children[0].innerHTML =
        `<img src="./public/Vector (3).png"> ${makeFriendlyNumbers(likesCount)}`;

    node.children[1].innerHTML =
        `<img src="./public/Group.png"> ${makeFriendlyNumbers(commentsCount)}`;
}

export function addNewsLinkClick(node, id) {
    if (!node) return;
    node.addEventListener('click', event => {
        event.preventDefault();
        outNews(id)
    });
}
