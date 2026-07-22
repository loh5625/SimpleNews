import newsMainCardConfig from './newsMainCardConfig.js';
import trendsNewsConfig from './trendsNewsConfig.js';
import outCards from './outCards.js';
import lastNewsCardConfig from './lastNewsCardConfig.js'


export let news = [
    {
        id: 1,
        tag: 'sport',
        img: './public/Rectangle 31 (1).png',
        date: new Date(2020, 10, 4, 11, 58),
        title: 'Требониан Галл происходил из старинного этрусского рода. В конце правления императора Деция Траяна он занимал должность легата',
        description: 'Будущий император Гай Вибий Требониан Галл родился около 206 года. Эта датировка основана на сообщении Псевдо-Аврелия Виктора, который в своей «Эпитоме» пишет, что на момент смерти Гаю было примерно сорок семь',
        likesCount: 11500,
        commentsCount: 1500,
        isLikes: true,
    },
    {
        id: 2,
        tag: 'sport',
        img: './public/Rectangle 31.png',
        date: new Date(2020, 10, 4, 11, 58),
        title: 'Мининформ приостанавливает статус СМИ для TUT.BY на три месяца с 1 октября',
        description: 'Приказом министра информации Игоря Луцкого от 29 сентября, который получила редакция, для TUT.BY приостановлена возможность использовать с 1 октября 2020 года статус сетевого издания.',
        likesCount: 11500,
        commentsCount: 1500,
        isLikes: true,
    },
    {
        id: 3,
        tag: 'sport',
        img: './public/Rectangle 31 (1).png',
        date: new Date(2020, 10, 4, 11, 58),
        title: 'Требониан Галл происходил из старинного этрусского рода. В конце правления императора Деция Траяна он занимал должность легата',
        description: 'Будущий император Гай Вибий Требониан Галл родился около 206 года. Эта датировка основана на сообщении Псевдо-Аврелия Виктора, который в своей «Эпитоме» пишет, что на момент смерти Гаю было примерно сорок семь',
        likesCount: 11500,
        commentsCount: 1500,
        isLikes: true,
    },
    {
        id: 4,
        tag: 'sport',
        img: './public/Rectangle 31.png',
        date: new Date(2020, 10, 4, 11, 58),
        title: 'Мининформ приостанавливает статус СМИ для TUT.BY на три месяца с 1 октября',
        description: 'Приказом министра информации Игоря Луцкого от 29 сентября, который получила редакция, для TUT.BY приостановлена возможность использовать с 1 октября 2020 года статус сетевого издания.',
        likesCount: 11500,
        commentsCount: 1500,
        isLikes: true,
    },
]
export function activateMainPage () { 
    outCards(news, newsMainCardConfig)
    let sortedByRateNews = [...news].sort(
        (n1, n2) => n2.likesCount - n1.likesCount
    )
    outCards(sortedByRateNews, trendsNewsConfig)
    let sortedByDate = [...news].sort(
        (n1, n2) => n2.date - n1.date
    )
    outCards(sortedByDate, lastNewsCardConfig)
}


window.addEventListener("DOMContentLoaded", () => {
    activateMainPage();
});