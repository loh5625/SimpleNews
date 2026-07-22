import { news } from './index.js'
import { fullNews } from './backend.js'
import outCards from './outCards.js'
import { addStatistics, addTag } from './helpers.js'
import { switchToNews } from './router.js'
import { DATE_OPTION } from './options.js'
import lastNewsCardConfig from './lastNewsCardConfig.js'
import { loggedUser, addComment } from './backend.js'
import outComments from './outComments.js'
let newsPage = document.getElementById('news-page')

export default function outNews(newsId) {
    newsPage.id = newsId

    let sortedByDate = [...news].sort(
        (a, b) => new Date(b.date) - new Date(a.date))
    outCards(sortedByDate, { sortedByDate, lastNewsCardConfig })
    let oneNews = fullNews.find(n => n.id == newsId)
    console.log("ID статьи:", newsId)
    console.log("Нашли статью:", oneNews)
    addStatistics(newsPage.querySelector('.statistics-container'), oneNews.likesCount, oneNews.commentsCount)
    outOneNews(newsPage.querySelector('.everything'), oneNews)
    switchToNews()
    outComments(newsId)
};

function outOneNews(newsContainer, { tag, title, date, img, text }) {
    console.log("Контейнер статьи:", newsContainer);

    if (!newsContainer) {
        console.error("Не найден блок .everything");
        return;
    }
    let infoContainer = newsContainer.querySelector('.info-container');
    console.log("infoContainer:", infoContainer);
    console.log("tag:", infoContainer?.querySelector('.tag'));
    addTag(infoContainer.querySelector('.tag'), tag)
    infoContainer.children[1].innerText = date.toLocaleString('ru', DATE_OPTION)
    newsContainer.children[1].innerText = title
    newsContainer.children[2].src = img
    newsContainer.children[3].innerText = text
}


const addCommentContainer = document.querySelector('.add-container');
function configAddCommentContainer(newsId) {
    addCommentContainer.children[0].src = loggedUser.img;
    let contentContainer = addCommentContainer.children[1];
    let buttonContainer = contentContainer.children[1];
    buttonContainer.children[1].onclick = () => {
        addComment(contentContainer.children[0].value, newsId);
        contentContainer.children[0].value = '';
        setTimeout(() => {
            outComments(newsId);
        }, 0);
    };
}

configAddCommentContainer(1)
