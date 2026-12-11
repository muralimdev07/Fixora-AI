import { Check, User, Wrench } from 'lucide-react';

const ACCOUNT_ROLES = [
  {
    id: 'customer',
    title: 'Customer Account',
    icon: User,
    benefits: [
      'Access device fault diagnosis.',
      'Upload appliance and machinery images.',
      'Receive repair recommendations.',
      'Discover nearby technicians.',
    ],
  },
  {
    id: 'shop',
    title: 'Repair Shop Account',
    icon: Wrench,
    benefits: [
      'Register repair business details.',
      'Manage repair services.',
      'Receive customer service requests.',
      'Maintain repair records.',
    ],
  },
];

/**
 * Selectable account role cards for Customer vs Repair Shop registration.
 */
function RoleSelector({ selectedRole, onSelectRole }) {
  return (
    <div className="fx-role-section">
      <div className="fx-role-header">
        <span className="fx-field-label">
          Account Type{' '}
          <span className="fx-field-required" aria-hidden="true">
            *
          </span>
        </span>
        <span className="fx-role-hint">Choose how you will use Fixora-AI</span>
      </div>

      <div
        className="fx-role-grid"
        role="radiogroup"
        aria-label="Account Type Selection"
      >
        {ACCOUNT_ROLES.map((role) => {
          const RoleIcon = role.icon;
          const isSelected = selectedRole === role.id;

          return (
            <button
              key={role.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectRole(role.id)}
              className={`fx-role-card ${isSelected ? 'fx-role-selected' : ''}`}
            >
              <div className="fx-role-card-top">
                <span className="fx-role-icon" aria-hidden="true">
                  <RoleIcon size={18} />
                </span>
                <span className="fx-role-check" aria-hidden="true">
                  {isSelected && <Check size={14} strokeWidth={2.5} />}
                </span>
              </div>

              <div className="fx-role-title">{role.title}</div>

              <ul className="fx-role-benefits">
                {role.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default RoleSelector;
