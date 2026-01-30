import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import MainPage from './pages/index';
import './styles/main.css';

const App = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" component={MainPage} />
            </Switch>
        </Router>
    );
};

ReactDOM.render(<App />, document.getElementById('root'));