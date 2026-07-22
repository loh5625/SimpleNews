import outComments from './outComments.js';
import { addComment } from './backend.js';
import { loggedUser } from './backend.js';

export function initNewsPage(newsId) {
    document.getElementById('news-page').style.display = 'block';
    document.getElementById('main-page').style.display = 'none';
    outComments(newsId);
    const addCommentBtn = document.querySelector('#news-page .add-container .confirm');
    const commentInput = document.querySelector('#news-page .add-container .place');
    const cancelBtn = document.querySelector('#news-page .add-container .cancel');
    
    if (addCommentBtn) {
        addCommentBtn.onclick = () => {
            const text = commentInput.value.trim();
            if (text) {
                addComment(text, newsId);
                commentInput.value = '';
                outComments(newsId);
            }
        };
    }
    
    if (cancelBtn) {
        cancelBtn.onclick = () => {
            commentInput.value = '';
        };
    }
}