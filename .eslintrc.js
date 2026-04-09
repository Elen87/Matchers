module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
    jest: true,
  },
  extends: 'airbnb-base',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'no-console': 'off',
    'import/prefer-default-export': 'off',
    
    'linebreak-style': ['error', 'windows'],
    
    'quotes': ['error', 'single'],
    
    'semi': ['error', 'always'],
    'semi-spacing': ['error', { before: false, after: true }],
    
    'indent': ['error', 2],
    
    'comma-dangle': ['error', 'always-multiline'],
    'comma-spacing': ['error', { before: false, after: true }],
    'comma-style': ['error', 'last'],
    
    'eol-last': ['error', 'always'],
    'no-trailing-spaces': 'error',
    'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 1 }],
    'padded-blocks': ['error', 'never'],
    
    'space-infix-ops': 'error',
    'space-before-blocks': ['error', 'always'],
    'space-before-function-paren': ['error', {
      anonymous: 'always',
      named: 'never',
      asyncArrow: 'always',
    }],
    'keyword-spacing': ['error', { before: true, after: true }],
    'space-in-parens': ['error', 'never'],
    'object-curly-spacing': ['error', 'always'],
    'array-bracket-spacing': ['error', 'never'],
    'computed-property-spacing': ['error', 'never'],
    'func-call-spacing': ['error', 'never'],
    'arrow-spacing': ['error', { before: true, after: true }],
    'block-spacing': ['error', 'always'],
    
    'brace-style': ['error', '1tbs', { allowSingleLine: true }],
    'arrow-parens': ['error', 'always'],
  
    'no-var': 'error',
    'prefer-const': 'error',
    
    'eqeqeq': ['error', 'always'],
    
    'no-magic-numbers': 'off', // отключаем для тестов
  },
  overrides: [
    {
      files: ['**/__tests__/**/*.js', '**/*.test.js'],
      rules: {
        'no-magic-numbers': 'off',
        'max-len': 'off',
      },
    },
  ],
}

