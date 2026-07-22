export default function (news, { id, configCardNode }) {
    let newsContainer = document.getElementById(id)
    if (!newsContainer) {
        console.error(`Не найден контейнер с id: ${id}`);
        return;
    }
    let bigNewsCart = newsContainer.children[0]
    cleanOldNews(newsContainer, bigNewsCart)
    for (let oneNew of news) {
        const copy = bigNewsCart.cloneNode(true);
        copy.style.display = 'block';
        configCardNode(copy, oneNew);
        newsContainer.appendChild(copy);
    }
}

function cleanOldNews(newsContainer, newsCart) {
    newsContainer.innerHTML = ''
    newsContainer.appendChild(newsCart)
}