import { news } from "./index.js";

export let fullNews = [
    {
        id: 1,
        tag: "sport",
        img: "./public/Rectangle 31 (1).png",
        date: new Date(2020, 10, 4, 11, 58),
        title: "Требониан Галл происходил из старинного этрусского рода. В конце правления императора Деция Траяна он занимал должность легата",
        text: "Будущий император Гай Вибий Требониан Галл родился около 206 года. Эта датировка основана на сообщении Псевдо-Аврелия Виктора, который в своей «Эпитоме» пишет, что на момент смерти Гаю было примерно сорок семь",
        likesCount: 11500,
        commentsCount: 1500,
    },
    {
        id: 2,
        tag: "sport",
        img: "./public/Rectangle 31.png",
        date: new Date(2020, 10, 4, 11, 58),
        title: "Мининформ приостанавливает статус СМИ для TUT.BY на три месяца с 1 октября",
        text: "Приказом министра информации Игоря Луцкого от 29 сентября, который получила редакция, для TUT.BY приостановлена возможность использовать с 1 октября 2020 года статус сетевого издания.",
        likesCount: 11500,
        commentsCount: 1500,
    },
    {
        id: 3,
        tag: "sport",
        img: "./public/Rectangle 31 (1).png",
        date: new Date(2020, 10, 4, 11, 58),
        title: "Требониан Галл происходил из старинного этрусского рода. В конце правления императора Деция Траяна он занимал должность легата",
        text: "Будущий император Гай Вибий Требониан Галл родился около 206 года. Эта датировка основана на сообщении Псевдо-Аврелия Виктора, который в своей «Эпитоме» пишет, что на момент смерти Гаю было примерно сорок семь",
        likesCount: 11500,
        commentsCount: 1500,
    },
    {
        id: 4,
        tag: "sport",
        img: "./public/Rectangle 31.png",
        date: new Date(2020, 10, 4, 11, 58),
        title: "Мининформ приостанавливает статус СМИ для TUT.BY на три месяца с 1 октября",
        text: "Приказом министра информации Игоря Луцкого от 29 сентября, который получила редакция, для TUT.BY приостановлена возможность использовать с 1 октября 2020 года статус сетевого издания.",
        likesCount: 11500,
        commentsCount: 1500,
    },
];

let lastId = fullNews.length;

export function addNews(newArticle) {
    const article = {
        ...newArticle,
        id: ++lastId,
    };

    fullNews.push(article);

    const { text, ...fields } = article;

    news.push({
        ...fields,
        description: text.slice(0, 100),
    });

    return article;
}

export const loggedUser = {
    id: 1,
    username: "Дядя Володя",
    img: "./public/Ellipse 5.png",
};

export let allComments = [];

export let lastCommentId = 0;
export let lastSubCommentId = 0;

export function addComment(text, newsId) {
    const comment = {
        id: ++lastCommentId,
        newsId,
        text,
        user: { ...loggedUser },
        subComments: [],
        answerTo: null, 
    };
    allComments.push(comment);
    return comment;
}

export function addSubComment(commentId, text, user) {
    const comment = allComments.find(c => c.id === commentId);

    if (!comment) return;

    const subComment = {
        id: ++lastSubCommentId,
        text,
        user: { ...user },
        answerTo: {
            username: comment.user.username,
            userId: comment.user.id,
        },
    };
    comment.subComments.push(subComment);
    return subComment;
}

export function getComments(newsId) {
    return allComments.filter(comment => comment.newsId === newsId);
}

export function deleteComment(commentId) {
    const index = allComments.findIndex(c => c.id === commentId);
    if (index > -1) {
        allComments.splice(index, 1);
        return true;
    }
    return false;
}

export function updateComment(commentId, text) {
    const comment = allComments.find(c => c.id === commentId);
    if (comment) {
        comment.text = text;
        return true;
    }
    return false;
}

