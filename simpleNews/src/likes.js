

export function makeLike(newsId) {
    let oneNews = news.find(n => n.id === newsId)
    oneNews.isLiked = !oneNews.isLiked
    let oneFullNews = fullNews.find(n => n.id === newsId)
    oneFullNews.isLiked = !oneFullNews.isLiked
    
    // *** ОБНОВЛЯЕМ ВИЗУАЛЬНО СЕРДЕЧКО ***
    updateHeartUI(newsId)
}

function updateHeartUI(newsId) {
    const heartButton = document.querySelector(`[data-news-id="${newsId}"] .heart`);
    const oneNews = news.find(n => n.id === newsId);
    
    if (heartButton && oneNews.isLiked) {
        heartButton.classList.add('active'); // красное сердечко
    } else if (heartButton) {
        heartButton.classList.remove('active'); // пустое сердечко
    }
}

// *** ПРИ ЗАГРУЗКЕ НОВОСТЕЙ - ПОКАЗЫВАЕМ НАЧАЛЬНОЕ СОСТОЯНИЕ ***
export function initLikes() {
    news.forEach(article => {
        updateHeartUI(article.id);
    });
}