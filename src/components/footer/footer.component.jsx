import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDiscord, faYoutube, faInstagram, faFacebook, faReddit, faXTwitter, faItchIo, faSteam } from '@fortawesome/free-brands-svg-icons';

import Animation from '../animation-section/animation-section.component';

const Footer = () => {
    return (
        <Container className="footer-container" fluid>
            <Animation type="fade-in">
            <Row>
                <div className="d-md-none footer-divider"></div>
                <Col className="social-col" md={6}>
                    <div className="footer-sub-container">
                        <h5 className="footer-header-5">Follow us on:</h5>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://www.youtube.com/@DreamonInteractive" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faYoutube} aria-hidden="true" />
                                YouTube
                            </a>
                        </div>
                        <br></br>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://www.instagram.com/dreamoninteractive/" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faInstagram} aria-hidden="true" />
                                Instagram
                            </a>
                        </div>
                        <br></br>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://www.facebook.com/DreamonInteractive/" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faFacebook} aria-hidden="true" />
                                Facebook
                            </a>
                        </div>
                        <br></br>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://www.reddit.com/r/DreamonInteractive/" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faReddit} aria-hidden="true" />
                                Reddit
                            </a>
                        </div>
                        <br></br>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://x.com/DreamonInt" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faXTwitter} aria-hidden="true" />
                                X
                            </a>
                        </div>
                    </div>
                </Col>
                <div className="d-md-none footer-divider"></div>
                <Col className="social-col" md={6}>
                    <div className="footer-sub-container">
                        <h5 className="footer-header-5">More we offer:</h5>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://rattacookie.itch.io/" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faItchIo} aria-hidden="true" className="me-2" />
                                Itch.io
                            </a>
                        </div>
                        <br></br>
                        <div className="d-inline-flex footer-social-link">
                            <a className="footer-link" href="https://store.steampowered.com/search/?publisher=Dreamon%20Interactive" target="_blank" rel="noopener noreferrer">
                                <FontAwesomeIcon icon={faSteam} aria-hidden="true" className="me-2" />
                                Steam
                            </a>
                        </div>
                    </div>
                </Col>
                <div className="d-md-none footer-divider"></div>
            </Row>
            </Animation>
            <Row>
                <Col className="text-center py-3">
                    <p>© 2026 Dreamon Interactive. All rights reserved.</p>
                </Col>
            </Row>
            
        </Container>
    )
}

export default Footer;