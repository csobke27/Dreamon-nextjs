'use client'

import {PortableText} from '@portabletext/react'
import {urlFor} from '../../sanity/lib/image'
import { Container, Row, Col } from 'react-bootstrap'
import { useState, useEffect } from 'react'

import Animation from "../../components/animation-section/animation-section.component";

const responseComponents = {
    types: {
        image: ({value}) => value?.asset ? (
            <figure>
                <img src={urlFor(value).width(1200).auto('format').url()} alt={value.alt || ''} loading="lazy" />
            </figure>
        ) : null,
    },
}

export default function MeetTheTeamPageClient({ teamInterviewList }) {
    const interviewCount = teamInterviewList?.length ?? 0;
    const lastRowCount = interviewCount % 4;
    const [selectedInterview, setSelectedInterview] = useState(null);

    return (
        <Container fluid className="meet-the-team-page">
            <Row className="center-content" style={{ marginTop: 50 }}>
                <Col className="no-padding">
                    <Animation>
                        <h1 className="text-center meet-the-team-title">
                            <b>Meet the Team</b>
                        </h1>
                    </Animation>
                </Col>
            </Row>

            <Row className="center-content" style={{ marginTop: 10 }}>
                <Col className="no-padding">
                    <Animation>
                        <h2 className="text-center meet-the-team-subtitle">
                            <b>Our Team Interviews</b>
                        </h2>
                    </Animation>
                </Col>
            </Row>

            <Row className="team-interview-grid g-4">
                {teamInterviewList?.map((interview, index) => (
                    <Col
                        xs={6}
                        lg={lastRowCount > 0 && index >= interviewCount - lastRowCount
                            ? 12 / lastRowCount
                            : 3}
                        key={interview._id || interview.name}
                    >
                        <div
                            className={`team-interview-card text-center ${selectedInterview?._id === interview._id ? 'selected' : ''}`}
                            onClick={() => setSelectedInterview((current) =>
                                current?._id === interview._id ? null : interview
                            )}
                        >
                            {interview.profilePicture?.asset && (
                                <img
                                    className="team-interview-picture"
                                    src={urlFor(interview.profilePicture).width(600).auto('format').url()}
                                    alt={interview.profilePicture.alt || interview.name}
                                    loading="lazy"
                                />
                            )}
                            <h3>{interview.name}</h3>
                            {interview.title && <p>{interview.title}</p>}
                        </div>
                    </Col>
                ))}
            </Row>
            <Row className="team-interview-details">
                <Col>
                    {selectedInterview && (
                        <div className="team-interview-details-content">
                            <h2>Meet {selectedInterview.name}</h2>
                            <h3>Role: {selectedInterview.title}</h3>
                            {selectedInterview.profilePicture?.asset && (
                                <img
                                    className="team-interview-details-picture"
                                    src={urlFor(selectedInterview.profilePicture).width(400).auto('format').url()}
                                    alt={selectedInterview.profilePicture.alt || selectedInterview.name}
                                    loading="lazy"
                                />
                            )}
                            {selectedInterview.questions?.map((item) => (
                                <article key={item._key}>
                                    <h3 className="team-interview-question">{item.question}</h3>
                                    {item.response?.length > 0 && (
                                        <div className="team-interview-response">
                                            <PortableText value={item.response} components={responseComponents} />
                                        </div>
                                    )}
                                </article>
                            ))}
                        </div>
                    )}
                </Col>
            </Row>
        </Container>
    );
}