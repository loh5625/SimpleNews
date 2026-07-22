import { addNewsLinkClick } from './helpers.js'

export default {
    id: 'last-state-container',
    configCardNode
}

function configCardNode(node, oneNews) {
    let { id, title, date } = oneNews
    console.log(node);

    const link = node.querySelector(".link");

    console.log(link);
    node.classList.add('news-description')
    node.id = id
    node.innerHTML='';
    addNewsLinkClick(node,id);
    node.append(createDateSpan(date));
    node.append(document.createTextNode(title));

    return node
}

function createDateSpan(date) {
    let span = document.createElement('span')
    span.innerText = `${date.getHours()}:${date.getMinutes()}`
    return span
}