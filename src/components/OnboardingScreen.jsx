import PrimaryButton from './PrimaryButton'
import { ONBOARDING_ICONS } from '../data/tasks'

function OnboardingScreen({ onGetStarted }) {
  return (
    <div className="flex h-full flex-col bg-white px-6 pt-12 pb-10">
      <div className="flex flex-1 flex-col items-center justify-center">
        <div className="relative h-64 w-72">
          {ONBOARDING_ICONS.map(({ icon, position, duration }) => (
            <div
              key={icon}
              className={`absolute ${position} animate-bounce text-4xl`}
              style={{ animationDuration: duration }}
            >
              {icon}
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-green-50 text-8xl shadow-inner">
              🎓
            </div>
          </div>
        </div>
        <div className="mt-8 text-center">
          <h1 className="text-3xl leading-tight font-extrabold text-gray-900">
            Your academic
            <br />
            success starts here
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
            Stay organized, track your grades, manage tasks, and reach your goal with GradeGuard.
          </p>
        </div>
      </div>
      <PrimaryButton onClick={onGetStarted} className="text-lg">
        Get Started
      </PrimaryButton>
      <div className="mt-5 flex justify-center gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={`h-1.5 rounded-full ${i === 0 ? 'w-6 bg-green-600' : 'w-2 bg-gray-200'}`} />
        ))}
      </div>
    </div>
  )
}

export default OnboardingScreen
