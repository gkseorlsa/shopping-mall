import { Outlet } from 'react-router-dom'
import Header from './Header'
import styles from './Layout.module.css'
import Footer from './Footer'

function Layout() {
    return (
        <div className={styles.layout}>
            <Header />
            <main className={styles.main}>
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default Layout