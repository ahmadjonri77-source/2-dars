import './header.css';
export default function Header() {
    return (
        <header>
            <header>
                <nav>
                    <div><img src="/img/logo.svg" alt="logo" /></div>
                
                    <div class="navbtn">
                        <button>Вход</button><button>Регистрация</button>
                    </div>
                    <i class="fa-solid fa-bars"></i>
                </nav>
                <div class="headertop">
                    <div>
                        <h1>команды мечты <br />создаются здесь</h1>
                        <p>
                            помощник в поиске работы и сотрудников <br />
                            в сфере образования
                        </p>
                        <button>Начать</button>
                    </div>
                    <div class="headertopimg">
                        <img src="/img/main_illustr.svg" alt="" />
                    </div>
                </div>
            </header>
        </header>
    )

}
