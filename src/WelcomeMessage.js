import {useTranslation} from 'react-i18next'
import {useOnThisDay} from './useOnThisDay'
import {random, LEAGUE} from './constants'

const teamCity = (team) => { const parts = team.split(' '); return parts[0] === 'New' ? parts[2] : parts[0] }

export default function WelcomeMessage({jsonData, onGoalSelect, votedGoalId, onSearchLink}) {
    const {t} = useTranslation()
    const { onThisDayGoals, month, day, dotwName, dotwMatches } = useOnThisDay(jsonData)
    return (
        <div className="alert alert-secondary border-radius-0 shadow-lg text-bg-light w-100" role="alert">
            <p className="alert-heading h1 mb-3">{t('welcome.title')}</p>
            <div className="align-items-start d-flex flex-column flex-sm-row gap-2">
                <img alt="Recording Light" height="30" src="/gifs/record-light.gif" width="30"/>
                <p className="align-items-center d-flex gap-1 m-0">
                    <button type="button" className="btn btn-link p-0" onClick={onSearchLink}>{t('welcome.clickOrSearch')}</button>
                    <span>{t('welcome.toWatchGoals')}</span></p>
            </div>
            <hr className="my-3"/>
            <div className="alert alert-warning d-inline-block m-0" role="alert">
                {t('welcome.lastSeason')}
            </div>
            <hr className="my-3"/>
            {onThisDayGoals.length > 0 ? (
                <div className="align-items-center d-flex flex-row flex-wrap gap-3">
                    <span className="h6 m-0">{t('welcome.otd')}</span>
                    <button className="button mw-0" disabled>{`${month}/${day}`}</button>
                    {onThisDayGoals.map(goal => (
                        <button className="button" data-ga={`${String(goal.year)} ${teamCity(goal.team)}`} key={goal.goal} onClick={() => onGoalSelect(goal.goal)}
                                title={`${String(goal.year)} ${teamCity(goal.team)}`} type="button">
                            {String(goal.year)} {teamCity(goal.team)}
                        </button>
                    ))}
                </div>
            ) : (
                <div className="align-items-center d-flex flex-row flex-wrap gap-3">
                    <span className="h6 m-0">{t('welcome.dotw')}</span>
                    {t('welcome.watchA')}
                    <button className="button dotw" data-ga={`${dotwName} Goal`} disabled={dotwMatches.length === 0} title={`${dotwName} ${t('welcome.goal')}`} type="button"
                            onClick={() => {
                                if (!dotwMatches.length) return
                                onGoalSelect(dotwMatches[random(0, dotwMatches.length - 1)].goal)
                            }}>{dotwName} {t('welcome.goal')}</button>
                </div>
            )}
            <hr className="my-3"/>
            {votedGoalId && <p className="m-0">{t('welcome.voted', {goalId: votedGoalId})}</p>}
            {!votedGoalId && <p className="m-0">{t('welcome.votePrompt')}</p>}
        </div>
    )
}
