console.log('Fast Learner app initialized');

// Add specific functionality here as needed


let MyData = [];
let globalId = 0;

const add = (text) => {
    globalId++;
    MyData.push({ id: globalId, text: text });
    console.log(`Added item ${globalId}: ${text}`);
};

const remove = (id) => {
    MyData = MyData.filter((item) => item.id !== id);
    console.log(`Removed item ${id}`);
    render();
};

const input = document.getElementById('goalInput');
const addBtn = document.getElementById('addBtn');


const render = () => {
    const contentWrapper = document.querySelector('.content-wrapper');
    const existingBucket = document.querySelector('.Bucket');

    if (existingBucket) {
        existingBucket.remove();
    }

    const newBucket = document.createElement('div');
    newBucket.className = 'Bucket';

    if (MyData.length === 0) {
        const p = document.createElement('p');
        p.textContent = 'My Goals';
        newBucket.appendChild(p);
    } else {
        const ul = document.createElement('ul');
        MyData.forEach((item) => {
            const li = document.createElement('li');
            li.className = 'goal-item';

            const span = document.createElement('span');
            span.textContent = item.text;

            const btn = document.createElement('button');
            btn.className = 'item-remove-btn';
            btn.textContent = 'Remove';
            btn.onclick = () => remove(item.id);

            li.appendChild(span);
            li.appendChild(btn);
            ul.appendChild(li);
        });
        newBucket.appendChild(ul);
    }

    contentWrapper.appendChild(newBucket);
};


addBtn.addEventListener('click', () => {
    const value = input.value.trim();
    if (value) {
        add(value);
        render();
        input.value = '';
    }
});