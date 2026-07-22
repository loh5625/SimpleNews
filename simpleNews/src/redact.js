import updateSubComment from "./outComments.js"
export function setupEditButton(commentElement, commentText) {
    let editButton = commentElement.querySelector('.redact');
    let userCommentEl = commentElement.querySelector('.user-comment');

    if (!editButton || !userCommentEl) return;

    editButton.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        // Еслив режиме редактирования, отменяем
        if (userCommentEl.contentEditable === 'true') {
            userCommentEl.contentEditable = 'false';
            editButton.textContent = 'Редактировать';
            return;
        }
        userCommentEl.contentEditable = 'true';
        userCommentEl.focus();
        editButton.textContent = 'Сохранить';
        userCommentEl.onkeypress = (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveEdit(editButton, userCommentEl, commentText);
            }
        };

        // document.addEventListener('click', function handleClickOutside(e) {
        //     if (!commentElement.contains(e.target)) {
        //         saveEdit(editButton, userCommentEl, commentText);
        //         document.removeEventListener('click', handleClickOutside);
        //     }
        // });
    });
}

function saveEdit(editButton, userCommentEl, originalText) {
    let newText = userCommentEl.textContent.trim();

    if (newText && newText !== originalText) {
        console.log('Updating comment from:', originalText, 'to:', newText);
        updateSubComment(originalText, newText);
    }

    userCommentEl.contentEditable = 'false';
    editButton.textContent = 'Редактировать';
}