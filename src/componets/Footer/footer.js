import './footer.css';

export default function Footer() {
    return (
        <footer>
            <div class="footdiv">
                <div class="foothp">
                    <button>Служба поддержки</button>
                    <p>Пользовательское соглашение <br />Правовая информация</p>
                    <p>Контакты <br />Помощь (FAQ)</p>
                    <div><img src="./img/Frame 40.svg" alt="" /></div>
                </div>
                <div class="footp">
                    <p>© Департамент образования и науки p. Москвы, 2023</p>
                    <p>
                        При полном или частичном использовании материалов c официальных
                        сайтов Правительства Москвы ссылка на источник обязательна.
                    </p>
                </div>
            </div>
        </footer>
    )
}