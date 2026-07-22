import { addSubComment, loggedUser } from "./backend.js";
import { allComments } from './backend.js'
import { configHideShowButton } from './toggleButton.js';
import { setupEditButton } from "./redact.js";

export const commentContainer = document.querySelector('.added-comments-container');
const commentTemplateWrapper = document.querySelector('.comment-template');
const commentTemplateInner = commentTemplateWrapper?.querySelector('.comment-container');

let examplesAdded = false;

export default function outComments(newsId) {
    console.log('outComments called with newsId:', newsId);
    if (!commentContainer) return;

    // remove previously added nodes (both examples and dynamic ones)
    const addedComments = commentContainer.querySelectorAll('[data-added="true"]');
    addedComments.forEach(el => el.remove());

    const comments = (typeof allComments !== 'undefined' ? allComments : []).filter(c => c.newsId === newsId);

    if (!examplesAdded) {
        const exampleCommentsParent = document.querySelector('.comments-example');
        if (exampleCommentsParent) {
            exampleCommentsParent.querySelectorAll('.comment-container').forEach((exampleComment) => {
                let copy = exampleComment.cloneNode(true);
                // mark example clones as added so they will be removed on refresh as well
                copy.setAttribute('data-added', 'true');
                copy.style.display = 'flex';

                let subCommentContainer = copy.querySelector('.replies');
                if (!subCommentContainer) {
                    subCommentContainer = document.createElement('div');
                    subCommentContainer.className = 'replies';
                    copy.appendChild(subCommentContainer);
                }

                const answerButton = copy.querySelector('.answer');
                if (answerButton) {
                    answerButton.addEventListener('click', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        answerHandler(newsId, Math.random(), copy);
                    });
                }

                configHideShowButton(copy);
                commentContainer.appendChild(copy);
            });
        }
        examplesAdded = true;
    }

    const parentComments = comments.filter(comment => {
        return !comments.some(c => c.subComments && c.subComments.includes(comment));
    });

    parentComments.forEach(comment => {
        if (comment.parentCommentId) return;

        const sample = document.querySelector('.comments-example .comment-container');
        if (!sample) return;
        let copy = sample.cloneNode(true);
        copy.setAttribute('data-added', 'true');

        const usernameEl = copy.querySelector('.username');
        const userCommentEl = copy.querySelector('.user-comment');
        if (usernameEl) usernameEl.textContent = comment.username || '';
        if (userCommentEl) userCommentEl.textContent = comment.text || '';

        let subCommentContainer = copy.querySelector('.replies');
        if (!subCommentContainer) {
            subCommentContainer = document.createElement('div');
            subCommentContainer.className = 'replies';
            copy.appendChild(subCommentContainer);
        } else {
            // Important: clear any example replies that exist in the template clone
            subCommentContainer.innerHTML = '';
        }

        (comment.subComments || []).forEach(sub => {
            if (!commentTemplateInner) return;
            let subCopy = commentTemplateInner.cloneNode(true);

            // Remove any nested example replies inside the sub-template
            const innerReplies = subCopy.querySelector('.replies');
            if (innerReplies) innerReplies.remove();

            subCopy.style.display = 'block';
            subCopy.setAttribute('data-added', 'true'); // mark dynamic subcomments too
            const subUsername = subCopy.querySelector('.username');
            const subUserComment = subCopy.querySelector('.user-comment');
            if (subUsername) subUsername.textContent = sub.username || '';
            if (subUserComment) subUserComment.textContent = sub.text || '';
            setupEditButton(subCopy, sub.text);
            subCommentContainer.appendChild(subCopy);
        });

        const answerButton = copy.querySelector('.answer');
        if (answerButton) {
            answerButton.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                answerHandler(newsId, comment.id, copy);
            });
        }

        console.log('Calling configHideShowButton for comment:', comment.username);
        configHideShowButton(copy);
        commentContainer.appendChild(copy);
    });
}

function answerHandler(newsId, commentId, commentNode) {
    console.log('Answer handler called for comment:', commentId);

    const answerTemplate = document.querySelector('.comment-template');
    if (!answerTemplate) {
        console.error('Template not found');
        return;
    }

    const answerForm = answerTemplate.cloneNode(true);
    answerForm.style.display = 'block';
    answerForm.setAttribute('data-added', 'true'); // mark form as added

    // Clear example replies or example user-comment inside the cloned form
    const exampleReplies = answerForm.querySelector('.replies');
    if (exampleReplies) exampleReplies.innerHTML = '';

    const exampleUserComment = answerForm.querySelector('.user-comment');
    if (exampleUserComment) {
        exampleUserComment.textContent = '';
        exampleUserComment.style.display = 'none';
    }

    const confirmBtn = answerForm.querySelector('.answer');
    const inputField = answerForm.querySelector('.comment-text');
    const usernameEl = answerForm.querySelector('.username');

    if (!inputField || !confirmBtn) {
        console.error('Input or button not found in template');
        return;
    }

    if (usernameEl) {
        if (typeof loggedUser === 'string') {
            usernameEl.textContent = loggedUser;
        } else if (loggedUser && loggedUser.name) {
            usernameEl.textContent = loggedUser.name;
        } else if (loggedUser && loggedUser.username) {
            usernameEl.textContent = loggedUser.username;
        } else {
            usernameEl.textContent = 'Я';
        }
    }

    commentNode.appendChild(answerForm);
    inputField.focus();
    inputField.placeholder = 'Напишите ответ...';
    inputField.value = '';

    confirmBtn.onclick = (e) => {
        e.preventDefault();
        const text = inputField.value.trim();
        console.log('Saving comment with text:', text);
        if (text) {
            addSubComment(commentId, text, loggedUser);
            console.log('Comment added, refreshing...');

            inputField.style.display = 'none';
            confirmBtn.style.display = 'none';

            const userComment = answerForm.querySelector('.user-comment');
            const redactBtn = answerForm.querySelector('.redact');
            if (userComment) {
                userComment.textContent = text;
                userComment.style.display = 'block';
                setupEditButton(answerForm, text);
            }
            if (redactBtn) {
                redactBtn.style.display = 'inline';
            }

            outComments(newsId);
        }
    };

    inputField.onkeypress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            confirmBtn.click();
        }
    };
}
export function updateSubComment(id, text) {
    allComments.find(c => c.subComments.find(sc => sc.id === id))
        .subComments.find(sc => sc.id === id).text = text
}
